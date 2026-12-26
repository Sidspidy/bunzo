import { IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProductDomain } from '@prisma/client';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Burgers' })
  @IsString()
  name!: string;

  @ApiProperty({ example: 'burgers' })
  @IsString()
  slug!: string;

  @ApiProperty({ enum: ProductDomain })
  @IsEnum(ProductDomain)
  domain!: ProductDomain;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
