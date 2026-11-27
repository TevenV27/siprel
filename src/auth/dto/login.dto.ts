import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail()
  @MaxLength(150)
  correo!: string;

  @IsString()
  @MinLength(1)
  @MaxLength(100)
  clave!: string;
}
