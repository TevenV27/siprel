import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseModule } from '../database/database.module';
import { PrestamosController } from './prestamos.controller';
import { PrestamosService } from './prestamos.service';
import { Prestamo } from './prestamo.entity';
import { LibrosModule } from '../libros/libros.module';
import { EstudiantesModule } from '../estudiantes/estudiantes.module';

@Module({
  imports: [TypeOrmModule.forFeature([Prestamo]), DatabaseModule, LibrosModule, EstudiantesModule],
  controllers: [PrestamosController],
  providers: [PrestamosService],
  exports: [PrestamosService],
})
export class PrestamosModule {}
