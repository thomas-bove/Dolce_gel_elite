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
import { CategoriesService } from '../categories/categories.service';

@Controller('admin/categories')
@UseGuards(JwtAuthGuard)
export class AdminCategoriesController {
  constructor(
    @Inject(CategoriesService) private readonly categories: CategoriesService,
  ) {}

  @Get()
  async list() {
    const categories = await this.categories.findAll();
    return { categories };
  }

  @Post()
  async create(
    @Body() body: { id: string; name: string; sort_order?: number },
  ) {
    return this.categories.create(body.id, body.name, body.sort_order ?? 99);
  }

  @Patch(':id')
  async patch(
    @Param('id') id: string,
    @Body() body: { name?: string; sort_order?: number },
  ) {
    return this.categories.update(id, body);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.categories.remove(id);
    return { ok: true };
  }
}
