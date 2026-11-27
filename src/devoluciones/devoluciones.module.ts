import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseModule } from '../database/database.module';
import { DevolucionesController } from './devoluciones.controller';
import { DevolucionesService } from './devoluciones.service';
import { Devolucion } from './devolucion.entity';
import { LibrosModule } from '../libros/libros.module';
import { PrestamosModule } from '../prestamos/prestamos.module';

@Module({
  imports: [TypeOrmModule.forFeature([Devolucion]), DatabaseModule, LibrosModule, PrestamosModule],
  controllers: [DevolucionesController],
  providers: [DevolucionesService],
  exports: [DevolucionesService],
})
export class DevolucionesModule {}
