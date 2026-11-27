import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { AppModule } from './app.module';
import { Libro } from './libros/libro.entity';
import { Estudiante } from './estudiantes/estudiante.entity';

async function cargarDatos() {
  const app = await NestFactory.createApplicationContext(AppModule);
  try {
    const db = app.get(DataSource);
    const libros = db.getRepository(Libro);
    const estudiantes = db.getRepository(Estudiante);
    const ejemplosLibros = [
      { isbn: 'ISBN-2233', titulo: 'La Odisea', autor: 'Homero', cantidadTotal: 20 },
      { isbn: 'ISBN-1048', titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', cantidadTotal: 12 },
      { isbn: 'ISBN-2081', titulo: 'El principito', autor: 'Antoine de Saint-Exupéry', cantidadTotal: 8 },
      { isbn: 'ISBN-3012', titulo: 'Don Quijote de la Mancha', autor: 'Miguel de Cervantes', cantidadTotal: 15 },
      { isbn: 'ISBN-4025', titulo: 'La vorágine', autor: 'José Eustasio Rivera', cantidadTotal: 6 },
      { isbn: 'ISBN-5096', titulo: 'María', autor: 'Jorge Isaacs', cantidadTotal: 0 },
    ];
    for (const libro of ejemplosLibros) {
      if (!(await libros.existsBy({ isbn: libro.isbn }))) await libros.save(libros.create(libro));
    }
    const ejemplosEstudiantes = [
      { documento: '1000000000', nombreCompleto: 'Jhoan Hurtado', grado: '11 A' },
      { documento: '1000000001', nombreCompleto: 'Santiago Serrano', grado: '10 B' },
      { documento: '1000000002', nombreCompleto: 'Andrés Quiceno', grado: '11 B' },
      { documento: '1000000003', nombreCompleto: 'Laura Echeverry', grado: '9 A' },
      { documento: '1000000004', nombreCompleto: 'Steven Victoria', grado: '10 A' },
      { documento: '1000000005', nombreCompleto: 'Dayan Pérez', grado: '9 B' },
    ];
    for (const estudiante of ejemplosEstudiantes) {
      if (!(await estudiantes.existsBy({ documento: estudiante.documento }))) {
        await estudiantes.save(estudiantes.create(estudiante));
      }
    }
    console.log('Datos de ejemplo preparados');
  } finally {
    await app.close();
  }
}

cargarDatos().catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});
