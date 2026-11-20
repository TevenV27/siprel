import { IsOptional, IsString, MaxLength, IsNotEmpty, Max, Min, IsInt } from "class-validator";

export class GuardarLibroDto {

    @IsString()
    @IsNotEmpty()
    @MaxLength(40)
    isbn!: string;

    @IsNotEmpty()
    @MaxLength(100)
    @IsString()
    titulo!: string;

    @IsNotEmpty()
    @MaxLength(100)
    @IsString()
    autor!: string

    @IsNotEmpty()
    @IsInt()
    @Min(0)
    @Max(100)
    cantidad!: number;

}