import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsEmail,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DeliveryMethod, OrderStatus, PaymentMethod, ProductDomain } from '@prisma/client';

export class OrderItemDto {
  @ApiProperty() @IsString() productSlug!: string;
  @ApiProperty() @IsString() name!: string;
  @ApiProperty({ enum: ProductDomain }) @IsEnum(ProductDomain) domain!: ProductDomain;
  @ApiProperty() @IsNumber() @Min(0) unitPrice!: number;
  @ApiProperty() @IsInt() @Min(1) quantity!: number;
  @ApiProperty() @IsString() image!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() unit?: string;
  @ApiPropertyOptional() @IsOptional() @IsArray() customization?: string[];
}

export class CreateOrderDto {
  @ApiProperty() @IsString() customerName!: string;
  @ApiProperty() @IsEmail() customerEmail!: string;
  @ApiProperty() @IsString() customerPhone!: string;
  @ApiProperty() @IsString() street!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() apartment?: string;
  @ApiProperty() @IsString() city!: string;
  @ApiProperty() @IsString() postalCode!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() instructions?: string;
  @ApiProperty({ enum: DeliveryMethod }) @IsEnum(DeliveryMethod) deliveryMethod!: DeliveryMethod;
  @ApiProperty({ enum: PaymentMethod }) @IsEnum(PaymentMethod) paymentMethod!: PaymentMethod;
  @ApiPropertyOptional() @IsOptional() @IsString() promoCode?: string;
  @ApiProperty({ type: [OrderItemDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items!: OrderItemDto[];
}

export class UpdateOrderStatusDto {
  @ApiProperty({ enum: OrderStatus })
  @IsEnum(OrderStatus)
  status!: OrderStatus;
}
