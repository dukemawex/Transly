import {
  IsString,
  IsEnum,
  IsOptional,
  IsNumber,
  IsPositive,
  MaxLength,
  MinLength,
  IsObject,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TranslationQuality } from '../entities/translation.entity';

export class CreateTranslationDto {
  @ApiProperty({ example: 'en' })
  @IsString()
  @MaxLength(10)
  sourceLanguage: string;

  @ApiProperty({ example: 'fr' })
  @IsString()
  @MaxLength(10)
  targetLanguage: string;

  @ApiProperty({ example: 'Hello, welcome to our platform!' })
  @IsString()
  @MinLength(1)
  sourceText: string;

  @ApiPropertyOptional({ example: 'Bonjour, bienvenue sur notre plateforme!' })
  @IsOptional()
  @IsString()
  translatedText?: string;

  @ApiPropertyOptional({ enum: TranslationQuality, default: TranslationQuality.STANDARD })
  @IsOptional()
  @IsEnum(TranslationQuality)
  quality?: TranslationQuality;

  @ApiPropertyOptional({ example: 'Homepage hero section greeting' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  context?: string;

  @ApiPropertyOptional({ example: 'hero.welcome_message' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  key?: string;

  @ApiPropertyOptional({ example: 'homepage' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  namespace?: string;

  @ApiProperty({ example: 'project-uuid' })
  @IsString()
  projectId: string;

  @ApiPropertyOptional({ description: 'Additional metadata' })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}
