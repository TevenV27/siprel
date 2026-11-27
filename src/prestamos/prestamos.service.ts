import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, ILike, Repository } from 'typeorm';
import { InventarioService } from '../database/inventario.service';
import { LibrosService } from '../libros/libros.service';
import { EstudiantesService } from '../estudiantes/estudiantes.service';
import { Prestamo } from './prestamo.entity';
import { GuardarPrestamoDto } from './dto/guardar-prestamo.dto';

@Injectable()
export class PrestamosService {
  constructor(
    @InjectRepository(Prestamo) private readonly prestamos: Repository<Prestamo>,
    private readonly inventario: InventarioService,
    private readonly libros: LibrosService,
    private readonly estudiantes: EstudiantesService,
  ) {}

  presentar(prestamo: Prestamo) {
    return {
      id: prestamo.id,
      libroId: prestamo.libroId,
      estudianteId: prestamo.estudianteId,
      cantidad: prestamo.cantidad,
      fechaPrestamo: prestamo.fechaPrestamo,
      isbn: prestamo.libro.isbn,
      libro: prestamo.libro.titulo,
      documento: prestamo.estudiante.documento,
      nombreCompleto: prestamo.estudiante.nombreCompleto,
      estado: prestamo.devuelto ? 'DEVUELTO' : 'PENDIENTE',
    };
  }

  async listar(buscar = '', pendientes = false) {
    const filtro = ILike(`%${buscar.trim()}%`);
    const estado = pendientes ? { devuelto: false } : {};
    const prestamos = await this.prestamos.find({
      where: [
        { ...estado, libro: { titulo: filtro } },
        { ...estado, estudiante: { documento: filtro } },
        { ...estado, estudiante: { nombreCompleto: filtro } },
      ],
      relations: { libro: true, estudiante: true },
      order: { id: 'DESC' },
    });
    return prestamos.map((prestamo) => this.presentar(prestamo));
  }

  async obtener(id: number, manager: EntityManager = this.prestamos.manager) {
    const prestamo = await manager.getRepository(Prestamo).findOne({
      where: { id },
      relations: { libro: true, estudiante: true },
    });
    if (!prestamo) throw new NotFoundException('Préstamo no encontrado');
    return this.presentar(prestamo);
  }

  crear(datos: GuardarPrestamoDto) {
    return this.inventario.ejecutar(async (manager) => {
      const libro = await this.libros.obtener(datos.libroId, manager);
      await this.estudiantes.obtener(datos.estudianteId, manager);
      if (datos.cantidad > libro.cantidad) throw new ConflictException('No hay suficientes ejemplares disponibles');
      const repositorio = manager.getRepository(Prestamo);
      const prestamo = await repositorio.save(repositorio.create({
        libroId: datos.libroId,
        estudianteId: datos.estudianteId,
        cantidad: datos.cantidad,
        fechaPrestamo: new Date(datos.fechaPrestamo ?? Date.now()),
      }));
      return this.obtener(prestamo.id, manager);
    });
  }

  actualizar(id: number, datos: GuardarPrestamoDto) {
    return this.inventario.ejecutar(async (manager) => {
      const anterior = await this.obtener(id, manager);
      if (anterior.estado === 'DEVUELTO') throw new ConflictException('No puedes editar un préstamo ya devuelto');
      const libro = await this.libros.obtener(datos.libroId, manager);
      await this.estudiantes.obtener(datos.estudianteId, manager);
      const disponibles = libro.cantidad + (anterior.libroId === datos.libroId ? anterior.cantidad : 0);
      if (datos.cantidad > disponibles) throw new ConflictException('No hay suficientes ejemplares disponibles');
      await manager.getRepository(Prestamo).update(id, {
        libroId: datos.libroId,
        estudianteId: datos.estudianteId,
        cantidad: datos.cantidad,
        fechaPrestamo: datos.fechaPrestamo ? new Date(datos.fechaPrestamo) : anterior.fechaPrestamo,
      });
      return this.obtener(id, manager);
    });
  }

  eliminar(id: number) {
    return this.inventario.ejecutar(async (manager) => {
      const prestamo = await this.obtener(id, manager);
      if (prestamo.estado === 'DEVUELTO') throw new ConflictException('Primero debes eliminar la devolución asociada');
      await manager.getRepository(Prestamo).delete(id);
      return { mensaje: 'Préstamo eliminado' };
    });
  }
}
