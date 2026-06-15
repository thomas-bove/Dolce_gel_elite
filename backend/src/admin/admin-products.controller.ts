import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import {
  ProductsService,
  type CreateProductInput,
  type UpdateProductInput,
} from '../products/products.service';

@Controller('admin/products')
@UseGuards(JwtAuthGuard)
export class AdminProductsController {
  constructor(
    @Inject(ProductsService) private readonly products: ProductsService,
  ) {}

  @Get()
  async list() {
    const products = await this.products.findAllAdmin();
    return { products };
  }

  @Get(':id')
  async one(@Param('id') id: string) {
    return this.products.findByIdAdmin(id);
  }

  @Post()
  async create(@Body() body: CreateProductInput) {
    return this.products.create(body);
  }

  @Patch(':id')
  async patch(@Param('id') id: string, @Body() body: UpdateProductInput) {
    return this.products.update(id, body);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.products.remove(id);
    return { ok: true };
  }
}
