import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { AuthService } from './auth.service';

export type PeticionAutenticada = Request & { usuario: { id: number; nombre: string; correo: string; rol: string }; token: string };

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector, private readonly auth: AuthService) {}

  async canActivate(contexto: ExecutionContext) {
    const publico = this.reflector.getAllAndOverride<boolean>('publico', [contexto.getHandler(), contexto.getClass()]);
    if (publico) return true;
    const peticion = contexto.switchToHttp().getRequest<PeticionAutenticada>();
    const [tipo, token] = peticion.headers.authorization?.split(' ') ?? [];
    if (tipo !== 'Bearer' || !token) throw new UnauthorizedException('Debes iniciar sesión');
    peticion.usuario = await this.auth.validar(token);
    peticion.token = token;
    return true;
  }
}
