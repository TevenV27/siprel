import { BuscarDto } from '../common/dto/buscar.dto';
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { DevolucionesService } from './devoluciones.service';
import { CrearDevolucionDto } from './dto/crear-devolucion.dto';
import { ActualizarDevolucionDto } from './dto/actualizar-devolucion.dto';

@Controller('devoluciones')
export class DevolucionesController {
  constructor(private readonly devoluciones: DevolucionesService) {}

  @Get()
  listar(@Query() filtros: BuscarDto) {
    return this.devoluciones.listar(filtros.buscar);
  }

  @Get(':id')
  obtener(@Param('id', ParseIntPipe) id: number) {
    return this.devoluciones.obtener(id);
  }

  @Post()
  crear(@Body() datos: CrearDevolucionDto) {
    return this.devoluciones.crear(datos);
  }

  @Put(':id')
  actualizar(@Param('id', ParseIntPipe) id: number, @Body() datos: ActualizarDevolucionDto) {
    return this.devoluciones.actualizar(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.devoluciones.eliminar(id);
  }
}
