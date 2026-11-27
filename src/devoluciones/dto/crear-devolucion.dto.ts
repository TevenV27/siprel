import { IsDateString, IsInt, IsOptional, Min } from 'class-validator';

export class CrearDevolucionDto {
  @IsInt()
  @Min(1)
  prestamoId!: number;

  @IsOptional()
  @IsDateString({ strict: true })
  fechaDevolucion?: string;
}
