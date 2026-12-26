import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePromoDto } from './dto/promotions.dto';

@Injectable()
export class PromotionsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.promotion.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async validateCode(rawCode: string, subtotal: number) {
    const code = rawCode.trim().toUpperCase();
    const promo = await this.prisma.promotion.findUnique({ where: { code } });
    if (!promo || !promo.isActive) {
      throw new NotFoundException('Promo code not found or inactive.');
    }
    if (promo.expiresAt && promo.expiresAt < new Date()) {
      throw new BadRequestException('This promo code has expired.');
    }
    if (subtotal < Number(promo.minSubtotal)) {
      throw new BadRequestException(
        `Minimum order subtotal of $${Number(promo.minSubtotal).toFixed(2)} required.`,
      );
    }
    return promo;
  }

  create(dto: CreatePromoDto) {
    return this.prisma.promotion.create({
      data: {
        ...dto,
        code: dto.code.trim().toUpperCase(),
      },
    });
  }
}
