import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TranslationsController } from './translations.controller';
import { TranslationsService } from './translations.service';
import { Translation } from './entities/translation.entity';
import { ProjectsModule } from '../projects/projects.module';
import { UsageModule } from '../usage/usage.module';

@Module({
  imports: [TypeOrmModule.forFeature([Translation]), ProjectsModule, UsageModule],
  controllers: [TranslationsController],
  providers: [TranslationsService],
  exports: [TranslationsService, TypeOrmModule],
})
export class TranslationsModule {}
