import { IsEmail, IsIn, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateClienteDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsEmail()
  email!:string;
  
  @IsOptional()
  @IsString()
  telefono?: string;

  @IsString()
  @IsNotEmpty()
  empresa: string;
  
  @IsIn(['nuevo', 'contactado', 'propuesta', 'cerrado'])
  etapa: string;
}
