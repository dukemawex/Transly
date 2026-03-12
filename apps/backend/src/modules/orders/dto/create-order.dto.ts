import {
  IsString,
  IsArray,
  ArrayMinSize,
  IsOptional,
  IsNumber,
  IsPositive,
  IsEnum,
  IsUUID,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum OrderQuality {
  STANDARD = 'standard',
  PROFESSIONAL = 'professional',
  EXPERT = 'expert',
  CERTIFIED = 'certified',
}

export class CreateOrderDto {
  @ApiProperty({ example: 'project-uuid' })
  @IsUUID()
  projectId: string;

  @ApiProperty({ example: ['fr', 'de', 'es'], isArray: true })
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  targetLanguages: string[];

  @ApiPropertyOptional({ enum: OrderQuality, default: OrderQuality.STANDARD })
  @IsOptional()
  @IsEnum(OrderQuality)
  quality?: OrderQuality;

  @ApiPropertyOptional({ example: 'Please use formal language throughout.' })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ example: 50000, description: 'Word count override' })
  @IsOptional()
  @IsNumber()
  @IsPositive()
  wordCount?: number;

  @ApiPropertyOptional({ description: 'Coupon or promo code' })
  @IsOptional()
  @IsString()
  couponCode?: string;
}
