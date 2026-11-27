import { BuscarDto } from '../common/dto/buscar.dto';
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { LibrosService } from './libros.service';
import { GuardarLibroDto } from './dto/guardar-libro.dto';

@Controller('libros')
export class LibrosController {
  constructor(private readonly libros: LibrosService) { }

  @Get()
  listar(@Query() filtros: BuscarDto) {
    return this.libros.listar(filtros.buscar);
  }

  @Get(':id')
  obtener(@Param('id', ParseIntPipe) id: number) {
    return this.libros.obtener(id);
  }

  @Post()
  crear(@Body() datos: GuardarLibroDto) {
    return this.libros.crear(datos);
  }

  @Put(':id')
  actualizar(@Param('id', ParseIntPipe) id: number, @Body() datos: GuardarLibroDto) {
    return this.libros.actualizar(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.libros.eliminar(id);
  }
}
