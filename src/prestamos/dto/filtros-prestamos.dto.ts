import { Transform } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';
import { BuscarDto } from '../../common/dto/buscar.dto';

export class FiltrosPrestamosDto extends BuscarDto {
  @IsOptional()
  @Transform(({ value }) => value === 'true' ? true : value === 'false' ? false : value)
  @IsBoolean()
  pendientes?: boolean;
}
