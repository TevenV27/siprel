import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Libro } from '../libros/libro.entity';
import { Estudiante } from '../estudiantes/estudiante.entity';
import { Prestamo } from '../prestamos/prestamo.entity';
import { Devolucion } from '../devoluciones/devolucion.entity';
import { Usuario } from '../auth/usuario.entity';
import { Sesion } from '../auth/sesion.entity';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER ?? 'tevendev',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME ?? 'siprel_bd',
  entities: [Libro, Estudiante, Prestamo, Devolucion, Usuario, Sesion],
  schema: process.env.DB_SCHEMA ?? 'public',
  synchronize: true,
};
