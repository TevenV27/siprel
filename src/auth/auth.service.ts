import { Injectable, OnModuleInit, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { createHash, randomBytes } from 'node:crypto';
import { LessThanOrEqual, MoreThan, Repository } from 'typeorm';
import { crearClave, verificarClave } from './claves';
import { Usuario } from './usuario.entity';
import { Sesion } from './sesion.entity';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    @InjectRepository(Usuario) private readonly usuarios: Repository<Usuario>,
    @InjectRepository(Sesion) private readonly sesiones: Repository<Sesion>,
  ) {}

  async onModuleInit() {
    if (await this.usuarios.count()) return;
    const correo = process.env.BIBLIOTECARIO_CORREO?.trim().toLowerCase();
    const clave = process.env.BIBLIOTECARIO_CLAVE;
    if (!correo || !clave || clave.length < 12) {
      throw new Error('Configura el correo y la clave inicial del bibliotecario en .env');
    }
    await this.usuarios.save(this.usuarios.create({
      nombre: process.env.BIBLIOTECARIO_NOMBRE ?? 'Bibliotecario',
      correo,
      clave: crearClave(clave),
    }));
  }

  private resumir(token: string) {
    return createHash('sha256').update(token).digest('hex');
  }

  private presentar(usuario: Usuario) {
    return { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: 'BIBLIOTECARIO' };
  }

  async ingresar(datos: LoginDto) {
    const usuario = await this.usuarios.findOneBy({ correo: datos.correo.toLowerCase() });
    if (!usuario || !verificarClave(datos.clave, usuario.clave)) {
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }
    const token = randomBytes(32).toString('hex');
    const vence = new Date(Date.now() + 8 * 60 * 60 * 1000);
    await this.sesiones.delete({ vence: LessThanOrEqual(new Date()) });
    await this.sesiones.save(this.sesiones.create({ token: this.resumir(token), usuarioId: usuario.id, vence }));
    return { token, vence, usuario: this.presentar(usuario) };
  }

  async validar(token: string) {
    const sesion = await this.sesiones.findOne({
      where: { token: this.resumir(token), vence: MoreThan(new Date()) },
      relations: { usuario: true },
    });
    if (!sesion) throw new UnauthorizedException('Sesión inválida o vencida');
    return this.presentar(sesion.usuario);
  }

  async salir(token: string) {
    await this.sesiones.delete({ token: this.resumir(token) });
    return { mensaje: 'Sesión cerrada' };
  }
}
