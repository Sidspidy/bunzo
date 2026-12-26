import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { CategoriesModule } from './categories/categories.module';
import { RestaurantModule } from './restaurant/restaurant.module';
import { GroceryModule } from './grocery/grocery.module';
import { PromotionsModule } from './promotions/promotions.module';
import { OrdersModule } from './orders/orders.module';
import { FavoritesModule } from './favorites/favorites.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UsersModule,
    FavoritesModule,
    CategoriesModule,
    RestaurantModule,
    GroceryModule,
    PromotionsModule,
    OrdersModule,
  ],
})
export class AppModule {}
