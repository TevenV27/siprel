import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, ILike, Repository } from 'typeorm';
import { InventarioService } from '../database/inventario.service';
import { Libro } from './libro.entity';
import { GuardarLibroDto } from './dto/guardar-libro.dto';

@Injectable()
export class LibrosService {
  constructor(
    @InjectRepository(Libro) private readonly libros: Repository<Libro>,
    private readonly inventario: InventarioService,
  ) {}

  private presentar(libro: Libro) {
    const prestados = libro.prestamos
      .filter((prestamo) => !prestamo.devuelto)
      .reduce((total, prestamo) => total + prestamo.cantidad, 0);
    return {
      id: libro.id,
      isbn: libro.isbn,
      titulo: libro.titulo,
      autor: libro.autor,
      cantidadTotal: libro.cantidadTotal,
      cantidad: libro.cantidadTotal - prestados,
    };
  }

  async listar(buscar = '') {
    const filtro = ILike(`%${buscar.trim()}%`);
    const libros = await this.libros.find({
      where: [{ titulo: filtro }, { autor: filtro }, { isbn: filtro }],
      relations: { prestamos: true },
      order: { titulo: 'ASC' },
    });
    return libros.map((libro) => this.presentar(libro));
  }

  async catalogo(buscar = '') {
    const libros = await this.libros.find({
      where: { titulo: ILike(`%${buscar.trim()}%`) },
      relations: { prestamos: true },
      order: { titulo: 'ASC' },
    });
    return libros.map((libro) => {
      const disponible = this.presentar(libro);
      return { id: disponible.id, titulo: disponible.titulo, cantidad: disponible.cantidad };
    });
  }

  async obtener(id: number, manager: EntityManager = this.libros.manager) {
    const libro = await manager.getRepository(Libro).findOne({
      where: { id },
      relations: { prestamos: true },
    });
    if (!libro) throw new NotFoundException('Libro no encontrado');
    return this.presentar(libro);
  }

  crear(datos: GuardarLibroDto) {
    return this.inventario.ejecutar(async (manager) => {
      const repositorio = manager.getRepository(Libro);
      const libro = await repositorio.save(repositorio.create(datos));
      return this.obtener(libro.id, manager);
    });
  }

  actualizar(id: number, datos: GuardarLibroDto) {
    return this.inventario.ejecutar(async (manager) => {
      const libro = await this.obtener(id, manager);
      if (datos.cantidadTotal < libro.cantidadTotal - libro.cantidad) {
        throw new ConflictException('La cantidad total no puede ser menor que la cantidad prestada');
      }
      await manager.getRepository(Libro).update(id, datos);
      return this.obtener(id, manager);
    });
  }

  eliminar(id: number) {
    return this.inventario.ejecutar(async (manager) => {
      await this.obtener(id, manager);
      await manager.getRepository(Libro).delete(id);
      return { mensaje: 'Libro eliminado' };
    });
  }
}
