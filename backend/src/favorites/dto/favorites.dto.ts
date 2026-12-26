import { IsEnum, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ProductDomain } from '@prisma/client';

export class ToggleFavoriteDto {
  @ApiProperty({ example: 'double-smash-royal' })
  @IsString()
  productSlug!: string;

  @ApiProperty({ enum: ProductDomain })
  @IsEnum(ProductDomain)
  domain!: ProductDomain;
}
