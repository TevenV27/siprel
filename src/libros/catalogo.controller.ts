import { BuscarDto } from '../common/dto/buscar.dto';
import { Controller, Get, Query } from '@nestjs/common';
import { Publico } from '../auth/publico.decorator';
import { LibrosService } from './libros.service';

@Publico()
@Controller('catalogo')
export class CatalogoController {
  constructor(private readonly libros: LibrosService) {}

  @Get()
  listar(@Query() filtros: BuscarDto) {
    return this.libros.catalogo(filtros.buscar);
  }
}
