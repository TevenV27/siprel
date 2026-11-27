import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { LibrosModule } from './libros/libros.module';
import { EstudiantesModule } from './estudiantes/estudiantes.module';
import { PrestamosModule } from './prestamos/prestamos.module';
import { DevolucionesModule } from './devoluciones/devoluciones.module';

@Module({
  imports: [DatabaseModule, AuthModule, LibrosModule, EstudiantesModule, PrestamosModule, DevolucionesModule],
})
export class AppModule {}
