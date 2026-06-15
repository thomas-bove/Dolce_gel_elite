import { Controller, Get, Inject, Param } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(
    @Inject(ProductsService) private readonly productsService: ProductsService,
  ) {}

  @Get()
  async list() {
    const products = await this.productsService.findAllPublic();
    return { products };
  }

  @Get(':id')
  async getOne(@Param('id') id: string) {
    return await this.productsService.findByIdPublic(id);
  }
}
