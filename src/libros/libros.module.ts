import { Module } from '@nestjs/common';
import { LibrosController } from './libros.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Libro } from './libro.entity';
import { LibrosService } from './libros.service';
import { DatabaseModule } from 'src/database/database.modulo';


@Module({
  imports: [TypeOrmModule.forFeature([Libro]), DatabaseModule],
  controllers: [LibrosController],
  providers: [LibrosService],
  exports: [LibrosService]

})
export class LibrosModule { }
