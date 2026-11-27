import { BuscarDto } from '../common/dto/buscar.dto';
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { EstudiantesService } from './estudiantes.service';
import { GuardarEstudianteDto } from './dto/guardar-estudiante.dto';

@Controller('estudiantes')
export class EstudiantesController {
  constructor(private readonly estudiantes: EstudiantesService) {}

  @Get()
  listar(@Query() filtros: BuscarDto) {
    return this.estudiantes.listar(filtros.buscar);
  }

  @Get(':id')
  obtener(@Param('id', ParseIntPipe) id: number) {
    return this.estudiantes.obtener(id);
  }

  @Post()
  crear(@Body() datos: GuardarEstudianteDto) {
    return this.estudiantes.crear(datos);
  }

  @Put(':id')
  actualizar(@Param('id', ParseIntPipe) id: number, @Body() datos: GuardarEstudianteDto) {
    return this.estudiantes.actualizar(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.estudiantes.eliminar(id);
  }
}
