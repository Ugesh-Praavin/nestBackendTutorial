import { IsEmail, IsEnum, IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsEnum(['Intern', 'HR', 'CEO'], { message: 'valid role required' })
  role: 'Intern' | 'HR' | 'CEO';
}
