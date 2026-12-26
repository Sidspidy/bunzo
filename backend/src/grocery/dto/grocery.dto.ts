import { IsArray, IsEnum, IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AvailabilityStatus } from '@prisma/client';

export class CreateGroceryProductDto {
  @ApiProperty() @IsString() slug!: string;
  @ApiProperty() @IsString() name!: string;
  @ApiProperty() @IsString() shortDescription!: string;
  @ApiProperty() @IsNumber() @Min(0) price!: number;
  @ApiProperty() @IsString() pricePerUnitLabel!: string;
  @ApiProperty() @IsString() unit!: string;
  @ApiProperty() @IsString() image!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() badge?: string;
  @ApiProperty() @IsString() fixtureSlot!: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(0) stockCount?: number;
  @ApiPropertyOptional({ enum: AvailabilityStatus })
  @IsOptional()
  @IsEnum(AvailabilityStatus)
  availability?: AvailabilityStatus;
  @ApiPropertyOptional() @IsOptional() @IsString() origin?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() storageTip?: string;
  @ApiPropertyOptional() @IsOptional() @IsArray() tags?: string[];
  @ApiProperty() @IsString() categoryId!: string;
  @ApiProperty() @IsString() sectionId!: string;
}

export class UpdateInventoryDto {
  @ApiProperty() @IsInt() @Min(0) stockCount!: number;
  @ApiPropertyOptional({ enum: AvailabilityStatus })
  @IsOptional()
  @IsEnum(AvailabilityStatus)
  availability?: AvailabilityStatus;
}
