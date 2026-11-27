import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, ILike, Repository } from 'typeorm';
import { InventarioService } from '../database/inventario.service';
import { Estudiante } from './estudiante.entity';
import { GuardarEstudianteDto } from './dto/guardar-estudiante.dto';

@Injectable()
export class EstudiantesService {
  constructor(
    @InjectRepository(Estudiante) private readonly estudiantes: Repository<Estudiante>,
    private readonly inventario: InventarioService,
  ) {}

  listar(buscar = '') {
    const filtro = ILike(`%${buscar.trim()}%`);
    return this.estudiantes.find({
      where: [{ documento: filtro }, { nombreCompleto: filtro }],
      order: { nombreCompleto: 'ASC' },
    });
  }

  async obtener(id: number, manager: EntityManager = this.estudiantes.manager) {
    const estudiante = await manager.getRepository(Estudiante).findOneBy({ id });
    if (!estudiante) throw new NotFoundException('Estudiante no encontrado');
    return estudiante;
  }

  crear(datos: GuardarEstudianteDto) {
    return this.inventario.ejecutar(async (manager) => {
      const repositorio = manager.getRepository(Estudiante);
      return repositorio.save(repositorio.create(datos));
    });
  }

  actualizar(id: number, datos: GuardarEstudianteDto) {
    return this.inventario.ejecutar(async (manager) => {
      await this.obtener(id, manager);
      await manager.getRepository(Estudiante).update(id, datos);
      return this.obtener(id, manager);
    });
  }

  eliminar(id: number) {
    return this.inventario.ejecutar(async (manager) => {
      await this.obtener(id, manager);
      await manager.getRepository(Estudiante).delete(id);
      return { mensaje: 'Estudiante eliminado' };
    });
  }
}
