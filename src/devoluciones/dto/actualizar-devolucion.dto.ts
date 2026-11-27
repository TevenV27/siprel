import { IsDateString } from 'class-validator';

export class ActualizarDevolucionDto {
  @IsDateString({ strict: true })
  fechaDevolucion!: string;
}
