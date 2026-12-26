import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { FavoritesService } from './favorites.service';
import { ToggleFavoriteDto } from './dto/favorites.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Favorites')
@Controller('favorites')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Get()
  @ApiOperation({ summary: 'List authenticated user liked items' })
  findAll(@CurrentUser('id') userId: string) {
    return this.favoritesService.findAllForUser(userId);
  }

  @Post('toggle')
  @ApiOperation({ summary: 'Toggle like on a restaurant or grocery item' })
  toggle(@CurrentUser('id') userId: string, @Body() dto: ToggleFavoriteDto) {
    return this.favoritesService.toggle(userId, dto);
  }
}
