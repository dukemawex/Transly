import {
  IsString,
  IsEnum,
  IsArray,
  ArrayMinSize,
  IsOptional,
  IsNumber,
  IsDateString,
  IsPositive,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProjectType } from '../entities/project.entity';

export class CreateProjectDto {
  @ApiProperty({ example: 'Website Localization Q1 2024' })
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional({ example: 'Full website localization for EU market' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ enum: ProjectType, example: ProjectType.WEBSITE })
  @IsEnum(ProjectType)
  type: ProjectType;

  @ApiProperty({ example: 'en' })
  @IsString()
  @MaxLength(10)
  sourceLanguage: string;

  @ApiProperty({ example: ['fr', 'de', 'es', 'it'], isArray: true })
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  targetLanguages: string[];

  @ApiPropertyOptional({ example: '2024-12-31T23:59:59Z' })
  @IsOptional()
  @IsDateString()
  deadline?: string;

  @ApiPropertyOptional({ example: 0.12 })
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 4 })
  @IsPositive()
  pricePerWord?: number;
}
