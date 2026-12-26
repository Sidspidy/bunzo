import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBurgerLayerDto, CreateRestaurantItemDto } from './dto/restaurant.dto';

@Injectable()
export class RestaurantService {
  constructor(private readonly prisma: PrismaService) {}

  findMenuItems(params: { category?: string; search?: string; popular?: string; offer?: string }) {
    const { category, search, popular, offer } = params;
    return this.prisma.restaurantItem.findMany({
      where: {
        isAvailable: true,
        category: category ? { slug: category } : undefined,
        isPopular: popular === 'true' ? true : undefined,
        isSpecialOffer: offer === 'true' ? true : undefined,
        OR: search
          ? [
              { name: { contains: search, mode: 'insensitive' } },
              { shortDescription: { contains: search, mode: 'insensitive' } },
            ]
          : undefined,
      },
      include: { category: true },
      orderBy: [{ isPopular: 'desc' }, { rating: 'desc' }],
    });
  }

  async findMenuItemBySlug(slug: string) {
    const item = await this.prisma.restaurantItem.findUnique({
      where: { slug },
      include: { category: true },
    });
    if (!item) throw new NotFoundException('Restaurant menu item not found.');
    return item;
  }

  createMenuItem(dto: CreateRestaurantItemDto) {
    return this.prisma.restaurantItem.create({
      data: {
        ...dto,
        ingredients: (dto.ingredients ?? []) as never,
        customizations: (dto.customizations ?? []) as never,
        pairWithSlugs: (dto.pairWithSlugs ?? []) as never,
      },
      include: { category: true },
    });
  }

  async updateMenuItem(id: string, dto: Partial<CreateRestaurantItemDto>) {
    const existing = await this.prisma.restaurantItem.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Restaurant menu item not found.');
    return this.prisma.restaurantItem.update({
      where: { id },
      data: {
        ...dto,
        ingredients: dto.ingredients ? (dto.ingredients as never) : undefined,
        customizations: dto.customizations ? (dto.customizations as never) : undefined,
        pairWithSlugs: dto.pairWithSlugs ? (dto.pairWithSlugs as never) : undefined,
      },
      include: { category: true },
    });
  }

  async removeMenuItem(id: string) {
    const existing = await this.prisma.restaurantItem.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Restaurant menu item not found.');
    return this.prisma.restaurantItem.delete({ where: { id } });
  }

  // Burger Builder Layers (with Admin-uploaded imageUrl support)
  findBurgerLayers() {
    return this.prisma.burgerLayer.findMany({
      orderBy: [{ layerType: 'asc' }, { sortOrder: 'asc' }],
    });
  }

  createBurgerLayer(dto: CreateBurgerLayerDto) {
    return this.prisma.burgerLayer.create({ data: dto });
  }

  async updateBurgerLayer(id: string, dto: Partial<CreateBurgerLayerDto>) {
    const existing = await this.prisma.burgerLayer.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Burger layer not found.');
    return this.prisma.burgerLayer.update({ where: { id }, data: dto });
  }
}
