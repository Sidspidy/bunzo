import { IsBoolean, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateProfileDto {
  @ApiPropertyOptional() @IsOptional() @IsString() @MinLength(2) fullName?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() phone?: string;
}

export class CreateAddressDto {
  @ApiProperty({ example: 'Home' }) @IsString() label!: string;
  @ApiProperty({ example: '412 Maplewood Avenue' }) @IsString() street!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() apartment?: string;
  @ApiProperty({ example: 'Ember District' }) @IsString() city!: string;
  @ApiProperty({ example: '10024' }) @IsString() postalCode!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() instructions?: string;
  @ApiPropertyOptional({ default: false }) @IsOptional() @IsBoolean() isDefault?: boolean;
}
