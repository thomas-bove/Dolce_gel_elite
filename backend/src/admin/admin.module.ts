import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { CategoriesModule } from '../categories/categories.module';
import { ProductsModule } from '../products/products.module';
import { AdminCategoriesController } from './admin-categories.controller';
import { AdminProductsController } from './admin-products.controller';

@Module({
  imports: [ProductsModule, CategoriesModule, AuthModule],
  controllers: [AdminProductsController, AdminCategoriesController],
})
export class AdminModule {}
