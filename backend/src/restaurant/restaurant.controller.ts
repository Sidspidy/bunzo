import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { RestaurantService } from './restaurant.service';
import { CreateBurgerLayerDto, CreateRestaurantItemDto } from './dto/restaurant.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Restaurant')
@Controller('restaurant')
export class RestaurantController {
  constructor(private readonly restaurantService: RestaurantService) {}

  @Get('items')
  @ApiQuery({ name: 'category', required: false })
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'popular', required: false })
  @ApiQuery({ name: 'offer', required: false })
  @ApiOperation({ summary: 'Browse restaurant menu items' })
  findAll(
    @Query('category') category?: string,
    @Query('search') search?: string,
    @Query('popular') popular?: string,
    @Query('offer') offer?: string,
  ) {
    return this.restaurantService.findMenuItems({ category, search, popular, offer });
  }

  @Get('items/:slug')
  @ApiOperation({ summary: 'Get menu-card details for a single dish' })
  findOne(@Param('slug') slug: string) {
    return this.restaurantService.findMenuItemBySlug(slug);
  }

  @Post('items')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create restaurant menu item (Admin)' })
  create(@Body() dto: CreateRestaurantItemDto) {
    return this.restaurantService.createMenuItem(dto);
  }

  @Patch('items/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update restaurant menu item (Admin)' })
  update(@Param('id') id: string, @Body() dto: Partial<CreateRestaurantItemDto>) {
    return this.restaurantService.updateMenuItem(id, dto);
  }

  @Delete('items/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete restaurant menu item (Admin)' })
  remove(@Param('id') id: string) {
    return this.restaurantService.removeMenuItem(id);
  }

  // Burger Builder Layer Endpoints
  @Get('burger-layers')
  @ApiOperation({ summary: 'List all Burger Builder layers including Admin-uploaded image URLs' })
  findLayers() {
    return this.restaurantService.findBurgerLayers();
  }

  @Post('burger-layers')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add a Burger Builder layer (Admin)' })
  createLayer(@Body() dto: CreateBurgerLayerDto) {
    return this.restaurantService.createBurgerLayer(dto);
  }

  @Patch('burger-layers/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update Burger Builder layer or upload new imageUrl (Admin)' })
  updateLayer(@Param('id') id: string, @Body() dto: Partial<CreateBurgerLayerDto>) {
    return this.restaurantService.updateBurgerLayer(id, dto);
  }
}
