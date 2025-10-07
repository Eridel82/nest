import { IsEmail, IsInt, IsNotEmpty, IsNumber, IsString, Min, min} from "class-validator";

export class UserDto {
    @IsString()
    id?: string;

    
    @IsString()
    nombre: string;
    
    @IsString()
    apaterno: string;
    
    @IsString()
    amaterno: string;
    
    @IsNumber()
    edad: number;
    
    @IsEmail()
    email: string;
    
}


//dto es un filtro que ordena los datos y estructura para hacer una peticion correctamente