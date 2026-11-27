import { Body, Controller, Get, HttpCode, Post, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { PeticionAutenticada } from './auth.guard';
import { LoginDto } from './dto/login.dto';
import { Publico } from './publico.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Publico()
  @Post('login')
  @HttpCode(200)
  ingresar(@Body() datos: LoginDto) {
    return this.auth.ingresar(datos);
  }

  @Get('perfil')
  perfil(@Req() peticion: PeticionAutenticada) {
    return peticion.usuario;
  }

  @Post('logout')
  @HttpCode(200)
  salir(@Req() peticion: PeticionAutenticada) {
    return this.auth.salir(peticion.token);
  }
}
