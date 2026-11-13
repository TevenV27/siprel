import { Controller, Get, Delete, Put, Post, Body, Param, Query } from '@nestjs/common';

@Controller('libros')
export class LibrosController {

    @Get()
    listar() {
        return '{"libro":"El principito","autor":"Antoine de Saint-Exupéry", "codigo":1,"precio":10.50}';
    }

}
