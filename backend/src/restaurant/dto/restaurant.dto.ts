import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BurgerLayerType } from '@prisma/client';

export class CreateRestaurantItemDto {
  @ApiProperty() @IsString() slug!: string;
  @ApiProperty() @IsString() name!: string;
  @ApiProperty() @IsString() shortDescription!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() chefNote?: string;
  @ApiProperty() @IsNumber() @Min(0) price!: number;
  @ApiPropertyOptional() @IsOptional() @IsNumber() @Min(0) originalPrice?: number;
  @ApiProperty() @IsString() image!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() badge?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() prepTime?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(0) calories?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(0) spiceLevel?: number;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() isPopular?: boolean;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() isSpecialOffer?: boolean;
  @ApiPropertyOptional() @IsOptional() @IsString() offerLabel?: string;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() isAvailable?: boolean;
  @ApiPropertyOptional() @IsOptional() @IsArray() ingredients?: string[];
  @ApiPropertyOptional() @IsOptional() @IsArray() customizations?: unknown[];
  @ApiPropertyOptional() @IsOptional() @IsArray() pairWithSlugs?: string[];
  @ApiProperty() @IsString() categoryId!: string;
}

export class CreateBurgerLayerDto {
  @ApiProperty() @IsString() slug!: string;
  @ApiProperty() @IsString() name!: string;
  @ApiProperty({ enum: BurgerLayerType }) @IsEnum(BurgerLayerType) layerType!: BurgerLayerType;
  @ApiPropertyOptional() @IsOptional() @IsString() note?: string;
  @ApiProperty() @IsNumber() @Min(0) price!: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(0) calories?: number;
  @ApiPropertyOptional() @IsOptional() @IsString() color?: string;
  @ApiPropertyOptional({ description: 'Uploaded PNG layer image URL from Admin' })
  @IsOptional()
  @IsString()
  imageUrl?: string;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() defaultIncluded?: boolean;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() isAvailable?: boolean;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(0) sortOrder?: number;
}
