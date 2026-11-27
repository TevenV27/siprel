import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseModule } from '../database/database.module';
import { LibrosController } from './libros.controller';
import { LibrosService } from './libros.service';
import { Libro } from './libro.entity';
import { CatalogoController } from './catalogo.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Libro]), DatabaseModule],
  controllers: [LibrosController, CatalogoController],
  providers: [LibrosService],
  exports: [LibrosService],
})
export class LibrosModule {}
