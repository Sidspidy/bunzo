import { Injectable, NotFoundException } from '@nestjs/common';
import { AvailabilityStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGroceryProductDto, UpdateInventoryDto } from './dto/grocery.dto';

@Injectable()
export class GroceryService {
  constructor(private readonly prisma: PrismaService) {}

  findSections() {
    return this.prisma.grocerySection.findMany({
      include: { _count: { select: { products: true } } },
      orderBy: { sortOrder: 'asc' },
    });
  }

  findProducts(params: { section?: string; search?: string; inStockOnly?: string }) {
    const { section, search, inStockOnly } = params;
    return this.prisma.groceryProduct.findMany({
      where: {
        section: section ? { slug: section } : undefined,
        availability: inStockOnly === 'true' ? AvailabilityStatus.IN_STOCK : undefined,
        OR: search
          ? [
              { name: { contains: search, mode: 'insensitive' } },
              { shortDescription: { contains: search, mode: 'insensitive' } },
            ]
          : undefined,
      },
      include: { section: true, category: true },
      orderBy: { name: 'asc' },
    });
  }

  async findProductBySlug(slug: string) {
    const product = await this.prisma.groceryProduct.findUnique({
      where: { slug },
      include: { section: true, category: true },
    });
    if (!product) throw new NotFoundException('Grocery product not found.');
    return product;
  }

  createProduct(dto: CreateGroceryProductDto) {
    return this.prisma.groceryProduct.create({
      data: {
        ...dto,
        tags: (dto.tags ?? []) as never,
      },
      include: { section: true, category: true },
    });
  }

  async updateInventory(id: string, dto: UpdateInventoryDto) {
    const existing = await this.prisma.groceryProduct.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Grocery product not found.');
    const derivedAvailability =
      dto.availability ??
      (dto.stockCount === 0
        ? AvailabilityStatus.OUT_OF_STOCK
        : dto.stockCount <= 8
          ? AvailabilityStatus.LOW_STOCK
          : AvailabilityStatus.IN_STOCK);

    return this.prisma.groceryProduct.update({
      where: { id },
      data: { stockCount: dto.stockCount, availability: derivedAvailability },
    });
  }

  async removeProduct(id: string) {
    const existing = await this.prisma.groceryProduct.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Grocery product not found.');
    return this.prisma.groceryProduct.delete({ where: { id } });
  }
}
