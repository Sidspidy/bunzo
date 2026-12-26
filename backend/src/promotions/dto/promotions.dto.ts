import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PromoType } from '@prisma/client';

export class ValidatePromoDto {
  @ApiProperty({ example: 'BUNZO10' }) @IsString() code!: string;
  @ApiProperty({ example: 28.5 }) @IsNumber() @Min(0) subtotal!: number;
}

export class CreatePromoDto {
  @ApiProperty({ example: 'WELCOME15' }) @IsString() code!: string;
  @ApiProperty({ example: '15% off your first order' }) @IsString() label!: string;
  @ApiProperty({ enum: PromoType }) @IsEnum(PromoType) type!: PromoType;
  @ApiProperty({ example: 15 }) @IsNumber() @Min(0) value!: number;
  @ApiPropertyOptional({ default: 0 }) @IsOptional() @IsNumber() @Min(0) minSubtotal?: number;
}
