import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { GroceryService } from './grocery.service';
import { CreateGroceryProductDto, UpdateInventoryDto } from './dto/grocery.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Grocery')
@Controller('grocery')
export class GroceryController {
  constructor(private readonly groceryService: GroceryService) {}

  @Get('sections')
  @ApiOperation({ summary: 'List physical grocery shop sections (Baskets, Freezer, Bakery, Shelves)' })
  findSections() {
    return this.groceryService.findSections();
  }

  @Get('products')
  @ApiQuery({ name: 'section', required: false })
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'inStockOnly', required: false })
  @ApiOperation({ summary: 'Browse grocery shop products' })
  findProducts(
    @Query('section') section?: string,
    @Query('search') search?: string,
    @Query('inStockOnly') inStockOnly?: string,
  ) {
    return this.groceryService.findProducts({ section, search, inStockOnly });
  }

  @Get('products/:slug')
  @ApiOperation({ summary: 'Get grocery product details' })
  findOne(@Param('slug') slug: string) {
    return this.groceryService.findProductBySlug(slug);
  }

  @Post('products')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create grocery product (Admin)' })
  create(@Body() dto: CreateGroceryProductDto) {
    return this.groceryService.createProduct(dto);
  }

  @Patch('products/:id/inventory')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update grocery stock count & availability (Admin)' })
  updateInventory(@Param('id') id: string, @Body() dto: UpdateInventoryDto) {
    return this.groceryService.updateInventory(id, dto);
  }

  @Delete('products/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete grocery product (Admin)' })
  remove(@Param('id') id: string) {
    return this.groceryService.removeProduct(id);
  }
}
