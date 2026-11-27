import { IsDateString, IsInt, IsOptional, Max, Min } from 'class-validator';

export class GuardarPrestamoDto {
  @IsInt()
  @Min(1)
  libroId!: number;

  @IsInt()
  @Min(1)
  estudianteId!: number;

  @IsInt()
  @Min(1)
  @Max(1000000)
  cantidad!: number;

  @IsOptional()
  @IsDateString({ strict: true })
  fechaPrestamo?: string;
}
