import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, ILike, Repository } from 'typeorm';
import { InventarioService } from '../database/inventario.service';
import { LibrosService } from '../libros/libros.service';
import { PrestamosService } from '../prestamos/prestamos.service';
import { Prestamo } from '../prestamos/prestamo.entity';
import { Devolucion } from './devolucion.entity';
import { CrearDevolucionDto } from './dto/crear-devolucion.dto';
import { ActualizarDevolucionDto } from './dto/actualizar-devolucion.dto';

@Injectable()
export class DevolucionesService {
  constructor(
    @InjectRepository(Devolucion) private readonly devoluciones: Repository<Devolucion>,
    private readonly inventario: InventarioService,
    private readonly prestamos: PrestamosService,
    private readonly libros: LibrosService,
  ) {}

  private presentar(devolucion: Devolucion) {
    return {
      ...this.prestamos.presentar(devolucion.prestamo),
      id: devolucion.id,
      prestamoId: devolucion.prestamoId,
      fechaDevolucion: devolucion.fechaDevolucion,
    };
  }

  async listar(buscar = '') {
    const filtro = ILike(`%${buscar.trim()}%`);
    const devoluciones = await this.devoluciones.find({
      where: [
        { prestamo: { libro: { titulo: filtro } } },
        { prestamo: { estudiante: { documento: filtro } } },
        { prestamo: { estudiante: { nombreCompleto: filtro } } },
      ],
      relations: { prestamo: { libro: true, estudiante: true } },
      order: { id: 'DESC' },
    });
    return devoluciones.map((devolucion) => this.presentar(devolucion));
  }

  async obtener(id: number, manager: EntityManager = this.devoluciones.manager) {
    const devolucion = await manager.getRepository(Devolucion).findOne({
      where: { id },
      relations: { prestamo: { libro: true, estudiante: true } },
    });
    if (!devolucion) throw new NotFoundException('Devolución no encontrada');
    return this.presentar(devolucion);
  }

  private validarFecha(fecha: Date, fechaPrestamo: Date) {
    if (fecha.getTime() < fechaPrestamo.getTime()) {
      throw new BadRequestException('La devolución no puede ser anterior al préstamo');
    }
  }

  crear(datos: CrearDevolucionDto) {
    return this.inventario.ejecutar(async (manager) => {
      const prestamo = await this.prestamos.obtener(datos.prestamoId, manager);
      if (prestamo.estado === 'DEVUELTO') throw new ConflictException('El préstamo ya tiene una devolución');
      const fecha = new Date(datos.fechaDevolucion ?? Date.now());
      this.validarFecha(fecha, prestamo.fechaPrestamo);
      const repositorio = manager.getRepository(Devolucion);
      const devolucion = await repositorio.save(repositorio.create({
        prestamoId: datos.prestamoId,
        fechaDevolucion: fecha,
      }));
      await manager.getRepository(Prestamo).update(prestamo.id, { devuelto: true });
      return this.obtener(devolucion.id, manager);
    });
  }

  actualizar(id: number, datos: ActualizarDevolucionDto) {
    return this.inventario.ejecutar(async (manager) => {
      const devolucion = await this.obtener(id, manager);
      const fecha = new Date(datos.fechaDevolucion);
      this.validarFecha(fecha, devolucion.fechaPrestamo);
      await manager.getRepository(Devolucion).update(id, { fechaDevolucion: fecha });
      return this.obtener(id, manager);
    });
  }

  eliminar(id: number) {
    return this.inventario.ejecutar(async (manager) => {
      const devolucion = await this.obtener(id, manager);
      const libro = await this.libros.obtener(devolucion.libroId, manager);
      if (libro.cantidad < devolucion.cantidad) {
        throw new ConflictException('No puedes deshacer la devolución: los ejemplares ya fueron prestados nuevamente');
      }
      await manager.getRepository(Devolucion).delete(id);
      await manager.getRepository(Prestamo).update(devolucion.prestamoId, { devuelto: false });
      return { mensaje: 'Devolución eliminada; el préstamo vuelve a estar pendiente' };
    });
  }
}
