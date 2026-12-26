import { Injectable, NotFoundException } from '@nestjs/common';
import { DeliveryMethod, OrderStatus, PromoType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { PromotionsService } from '../promotions/promotions.service';
import { CreateOrderDto } from './dto/orders.dto';

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly promotionsService: PromotionsService,
  ) {}

  async create(dto: CreateOrderDto, userId?: string) {
    const subtotal = +dto.items
      .reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
      .toFixed(2);

    let deliveryFee = 0;
    if (dto.deliveryMethod === DeliveryMethod.EXPRESS) deliveryFee = 49;
    else if (dto.deliveryMethod === DeliveryMethod.STANDARD) deliveryFee = subtotal >= 499 ? 0 : 39;

    let discount = 0;
    let appliedPromoCode: string | undefined;

    if (dto.promoCode) {
      const promo = await this.promotionsService.validateCode(dto.promoCode, subtotal);
      appliedPromoCode = promo.code;
      if (promo.type === PromoType.PERCENT) {
        discount = Math.min(subtotal, +(subtotal * (Number(promo.value) / 100)).toFixed(2));
      } else if (promo.type === PromoType.FIXED) {
        discount = Math.min(subtotal, Number(promo.value));
      } else if (promo.type === PromoType.SHIPPING) {
        deliveryFee = 0;
      }
    }

    const total = Math.max(0, +(subtotal - discount + deliveryFee).toFixed(2));
    const orderNumber = `BNZ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    return this.prisma.order.create({
      data: {
        orderNumber,
        userId,
        status: OrderStatus.PREPARING,
        deliveryMethod: dto.deliveryMethod,
        paymentMethod: dto.paymentMethod,
        customerName: dto.customerName,
        customerEmail: dto.customerEmail,
        customerPhone: dto.customerPhone,
        street: dto.street,
        apartment: dto.apartment,
        city: dto.city,
        postalCode: dto.postalCode,
        instructions: dto.instructions,
        promoCode: appliedPromoCode,
        subtotal,
        discount,
        deliveryFee,
        total,
        items: {
          create: dto.items.map((item) => ({
            productSlug: item.productSlug,
            name: item.name,
            domain: item.domain,
            unitPrice: item.unitPrice,
            quantity: item.quantity,
            image: item.image,
            unit: item.unit,
            customization: (item.customization ?? []) as never,
          })),
        },
      },
      include: { items: true },
    });
  }

  async findByOrderNumber(orderNumber: string) {
    const order = await this.prisma.order.findUnique({
      where: { orderNumber },
      include: { items: true },
    });
    if (!order) throw new NotFoundException('Order not found.');
    return order;
  }

  findForUser(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  findAll() {
    return this.prisma.order.findMany({
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: string, status: OrderStatus) {
    const existing = await this.prisma.order.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Order not found.');
    return this.prisma.order.update({
      where: { id },
      data: { status },
      include: { items: true },
    });
  }

  async getAdminDashboardStats() {
    const [orderCount, customerCount, orders] = await Promise.all([
      this.prisma.order.count(),
      this.prisma.user.count({ where: { role: 'CUSTOMER' } }),
      this.prisma.order.findMany({ include: { items: true } }),
    ]);

    let revenue = 0;
    let restaurantSales = 0;
    let grocerySales = 0;

    for (const order of orders) {
      revenue += Number(order.total);
      for (const item of order.items) {
        const line = Number(item.unitPrice) * item.quantity;
        if (item.domain === 'RESTAURANT') restaurantSales += line;
        else grocerySales += line;
      }
    }

    return {
      totalOrders: orderCount,
      totalCustomers: customerCount,
      revenue: +revenue.toFixed(2),
      restaurantSales: +restaurantSales.toFixed(2),
      grocerySales: +grocerySales.toFixed(2),
    };
  }
}
