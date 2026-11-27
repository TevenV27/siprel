import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { Response } from 'express';
import { QueryFailedError } from 'typeorm';

@Catch(QueryFailedError)
export class DatabaseFilter implements ExceptionFilter {
  catch(error: QueryFailedError, contexto: ArgumentsHost) {
    const respuesta = contexto.switchToHttp().getResponse<Response>();
    const codigo = (error.driverError as { code?: string }).code;
    if (codigo === '23505' || codigo === '23503' || codigo === '23001') {
      return respuesta.status(409).json({
        statusCode: 409,
        message: codigo === '23505' ? 'Ya existe un registro con ese identificador' : 'El registro tiene relaciones que impiden la operación',
        error: 'Conflict',
      });
    }
    return respuesta.status(500).json({ statusCode: 500, message: 'Error de base de datos', error: 'Internal Server Error' });
  }
}
