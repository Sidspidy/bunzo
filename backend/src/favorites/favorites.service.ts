import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ToggleFavoriteDto } from './dto/favorites.dto';

@Injectable()
export class FavoritesService {
  constructor(private readonly prisma: PrismaService) {}

  findAllForUser(userId: string) {
    return this.prisma.favorite.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async toggle(userId: string, dto: ToggleFavoriteDto) {
    const existing = await this.prisma.favorite.findUnique({
      where: {
        userId_productSlug: {
          userId,
          productSlug: dto.productSlug,
        },
      },
    });

    if (existing) {
      await this.prisma.favorite.delete({ where: { id: existing.id } });
      return { liked: false, productSlug: dto.productSlug };
    }

    await this.prisma.favorite.create({
      data: {
        userId,
        productSlug: dto.productSlug,
        domain: dto.domain,
      },
    });
    return { liked: true, productSlug: dto.productSlug };
  }
}
