import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ example: 'Maya Patel' })
  @IsString()
  @MinLength(2)
  fullName!: string;

  @ApiProperty({ example: 'maya@bunzo.kitchen' })
  @IsEmail()
  email!: string;

  @ApiPropertyOptional({ example: '+1 555 286 9104' })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ example: 'StrongPass123!' })
  @IsString()
  @MinLength(6)
  password!: string;
}

export class LoginDto {
  @ApiProperty({ example: 'maya@bunzo.kitchen' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'StrongPass123!' })
  @IsString()
  @MinLength(6)
  password!: string;
}
