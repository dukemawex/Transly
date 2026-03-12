import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UseGuards,
  Req,
  Query,
  HttpCode,
  HttpStatus,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { Request } from 'express';
import { TranslationsService } from './translations.service';
import { CreateTranslationDto } from './dto/create-translation.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';
import { TranslationStatus } from './entities/translation.entity';

@ApiTags('translations')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('access-token')
@Controller('translations')
export class TranslationsController {
  constructor(private readonly translationsService: TranslationsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new translation request' })
  @ApiResponse({ status: 201, description: 'Translation created' })
  create(@Body() createTranslationDto: CreateTranslationDto, @Req() req: Request) {
    const user = req.user as any;
    return this.translationsService.create(createTranslationDto, user.id, user.role);
  }

  @Get()
  @ApiOperation({ summary: 'List translations' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, enum: TranslationStatus })
  @ApiQuery({ name: 'targetLanguage', required: false, type: String })
  @ApiQuery({ name: 'projectId', required: false, type: String })
  findAll(
    @Req() req: Request,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('status') status?: TranslationStatus,
    @Query('targetLanguage') targetLanguage?: string,
    @Query('projectId') projectId?: string,
  ) {
    const user = req.user as any;
    return this.translationsService.findAll(
      { page, limit, status, targetLanguage, projectId },
      user.id,
      user.role,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a translation by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @Req() req: Request) {
    const user = req.user as any;
    return this.translationsService.findOne(id, user.id, user.role);
  }

  @Patch(':id/translate')
  @Roles(UserRole.TRANSLATOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Submit translated text (translator/admin only)' })
  submitTranslation(
    @Param('id', ParseUUIDPipe) id: string,
    @Body('translatedText') translatedText: string,
    @Req() req: Request,
  ) {
    const user = req.user as any;
    return this.translationsService.updateTranslation(id, translatedText, user.id);
  }

  @Patch(':id/approve')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Approve a translation (admin only)' })
  approve(
    @Param('id', ParseUUIDPipe) id: string,
    @Body('notes') notes: string,
    @Req() req: Request,
  ) {
    const user = req.user as any;
    return this.translationsService.approve(id, user.id, notes);
  }

  @Patch(':id/reject')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Reject a translation (admin only)' })
  reject(
    @Param('id', ParseUUIDPipe) id: string,
    @Body('reason') reason: string,
    @Req() req: Request,
  ) {
    const user = req.user as any;
    return this.translationsService.reject(id, user.id, reason);
  }
}
