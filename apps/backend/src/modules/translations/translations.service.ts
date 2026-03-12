import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Translation,
  TranslationStatus,
  TranslationQuality,
} from './entities/translation.entity';
import { CreateTranslationDto } from './dto/create-translation.dto';
import { UserRole } from '../users/entities/user.entity';
import { ProjectsService } from '../projects/projects.service';
import { UsageService } from '../usage/usage.service';

export interface TranslationFilters {
  page?: number;
  limit?: number;
  status?: TranslationStatus;
  targetLanguage?: string;
  projectId?: string;
}

@Injectable()
export class TranslationsService {
  private readonly logger = new Logger(TranslationsService.name);
  private readonly PRICE_PER_WORD: Record<TranslationQuality, number> = {
    [TranslationQuality.STANDARD]: 0.05,
    [TranslationQuality.PROFESSIONAL]: 0.10,
    [TranslationQuality.EXPERT]: 0.18,
    [TranslationQuality.CERTIFIED]: 0.25,
  };

  constructor(
    @InjectRepository(Translation)
    private readonly translationsRepository: Repository<Translation>,
    private readonly projectsService: ProjectsService,
    private readonly usageService: UsageService,
  ) {}

  async create(
    createTranslationDto: CreateTranslationDto,
    userId: string,
    userRole: UserRole,
  ): Promise<Translation> {
    // Verify project access
    await this.projectsService.findOne(
      createTranslationDto.projectId,
      userId,
      userRole,
    );

    const wordCount = this.countWords(createTranslationDto.sourceText);
    const characterCount = createTranslationDto.sourceText.length;
    const quality = createTranslationDto.quality || TranslationQuality.STANDARD;
    const cost = wordCount * this.PRICE_PER_WORD[quality];

    const translation = this.translationsRepository.create({
      ...createTranslationDto,
      wordCount,
      characterCount,
      cost,
    });

    const saved = await this.translationsRepository.save(translation);

    // Record usage
    await this.usageService.recordUsage({
      userId,
      wordCount,
      characterCount,
      sourceLanguage: createTranslationDto.sourceLanguage,
      targetLanguage: createTranslationDto.targetLanguage,
      projectId: createTranslationDto.projectId,
      translationId: saved.id,
      cost,
    });

    return saved;
  }

  async findAll(filters: TranslationFilters = {}, userId?: string, userRole?: UserRole) {
    const { page = 1, limit = 50, status, targetLanguage, projectId } = filters;
    const skip = (page - 1) * limit;

    const qb = this.translationsRepository
      .createQueryBuilder('translation')
      .leftJoinAndSelect('translation.project', 'project')
      .leftJoinAndSelect('translation.translator', 'translator')
      .orderBy('translation.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    if (userRole !== UserRole.ADMIN && userId) {
      qb.where('project.ownerId = :userId', { userId });
    }

    if (projectId) qb.andWhere('translation.projectId = :projectId', { projectId });
    if (status) qb.andWhere('translation.status = :status', { status });
    if (targetLanguage) {
      qb.andWhere('translation.targetLanguage = :targetLanguage', { targetLanguage });
    }

    const [data, total] = await qb.getManyAndCount();

    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string, userId?: string, userRole?: UserRole): Promise<Translation> {
    const translation = await this.translationsRepository.findOne({
      where: { id },
      relations: ['project', 'translator', 'reviewer'],
    });

    if (!translation) {
      throw new NotFoundException(`Translation with ID ${id} not found`);
    }

    if (
      userRole !== UserRole.ADMIN &&
      userRole !== UserRole.TRANSLATOR &&
      translation.project?.ownerId !== userId
    ) {
      throw new ForbiddenException('Access denied');
    }

    return translation;
  }

  async updateTranslation(
    id: string,
    translatedText: string,
    translatorId: string,
  ): Promise<Translation> {
    const translation = await this.translationsRepository.findOne({
      where: { id },
    });

    if (!translation) {
      throw new NotFoundException(`Translation ${id} not found`);
    }

    translation.translatedText = translatedText;
    translation.translatorId = translatorId;
    translation.status = TranslationStatus.REVIEW;
    translation.revisionCount = (translation.revisionCount || 0) + 1;

    return this.translationsRepository.save(translation);
  }

  async approve(id: string, reviewerId: string, notes?: string): Promise<Translation> {
    const translation = await this.translationsRepository.findOne({ where: { id } });

    if (!translation) {
      throw new NotFoundException(`Translation ${id} not found`);
    }

    if (translation.status !== TranslationStatus.REVIEW) {
      throw new BadRequestException('Translation must be in review status to approve');
    }

    translation.status = TranslationStatus.COMPLETED;
    translation.reviewerId = reviewerId;
    translation.reviewerNotes = notes;
    translation.completedAt = new Date();

    return this.translationsRepository.save(translation);
  }

  async reject(id: string, reviewerId: string, reason: string): Promise<Translation> {
    const translation = await this.translationsRepository.findOne({ where: { id } });

    if (!translation) {
      throw new NotFoundException(`Translation ${id} not found`);
    }

    translation.status = TranslationStatus.REJECTED;
    translation.reviewerId = reviewerId;
    translation.reviewerNotes = reason;

    return this.translationsRepository.save(translation);
  }

  private countWords(text: string): number {
    return text.trim().split(/\s+/).filter(Boolean).length;
  }
}
