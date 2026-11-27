import { FiltrosPrestamosDto } from './dto/filtros-prestamos.dto';
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { PrestamosService } from './prestamos.service';
import { GuardarPrestamoDto } from './dto/guardar-prestamo.dto';

@Controller('prestamos')
export class PrestamosController {
  constructor(private readonly prestamos: PrestamosService) {}

  @Get()
  listar(@Query() filtros: FiltrosPrestamosDto) {
    return this.prestamos.listar(filtros.buscar, filtros.pendientes);
  }

  @Get(':id')
  obtener(@Param('id', ParseIntPipe) id: number) {
    return this.prestamos.obtener(id);
  }

  @Post()
  crear(@Body() datos: GuardarPrestamoDto) {
    return this.prestamos.crear(datos);
  }

  @Put(':id')
  actualizar(@Param('id', ParseIntPipe) id: number, @Body() datos: GuardarPrestamoDto) {
    return this.prestamos.actualizar(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.prestamos.eliminar(id);
  }
}
