import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { UsageRecord, UsageType } from './entities/usage.entity';
import { startOfMonth, endOfMonth } from 'date-fns';

export interface RecordUsageDto {
  userId: string;
  wordCount: number;
  characterCount: number;
  sourceLanguage?: string;
  targetLanguage?: string;
  projectId?: string;
  translationId?: string;
  cost?: number;
  type?: UsageType;
}

@Injectable()
export class UsageService {
  private readonly logger = new Logger(UsageService.name);

  constructor(
    @InjectRepository(UsageRecord)
    private readonly usageRepository: Repository<UsageRecord>,
  ) {}

  async recordUsage(dto: RecordUsageDto): Promise<UsageRecord> {
    const now = new Date();
    const periodStart = startOfMonth(now);
    const periodEnd = endOfMonth(now);

    const record = this.usageRepository.create({
      userId: dto.userId,
      type: dto.type || UsageType.TRANSLATION,
      wordCount: dto.wordCount,
      characterCount: dto.characterCount,
      sourceLanguage: dto.sourceLanguage,
      targetLanguage: dto.targetLanguage,
      projectId: dto.projectId,
      translationId: dto.translationId,
      cost: dto.cost || 0,
      billingPeriodStart: periodStart,
      billingPeriodEnd: periodEnd,
    });

    return this.usageRepository.save(record);
  }

  async getMonthlyUsage(userId: string, date?: Date): Promise<{
    wordCount: number;
    characterCount: number;
    cost: number;
    records: UsageRecord[];
  }> {
    const targetDate = date || new Date();
    const periodStart = startOfMonth(targetDate);
    const periodEnd = endOfMonth(targetDate);

    const records = await this.usageRepository.find({
      where: {
        userId,
        billingPeriodStart: Between(periodStart, periodEnd),
      },
      order: { createdAt: 'DESC' },
    });

    const totals = records.reduce(
      (acc, record) => ({
        wordCount: acc.wordCount + record.wordCount,
        characterCount: acc.characterCount + record.characterCount,
        cost: acc.cost + Number(record.cost),
      }),
      { wordCount: 0, characterCount: 0, cost: 0 },
    );

    return { ...totals, records };
  }

  async getCurrentMonthWordCount(userId: string): Promise<number> {
    const now = new Date();
    const periodStart = startOfMonth(now);
    const periodEnd = endOfMonth(now);

    const result = await this.usageRepository
      .createQueryBuilder('usage')
      .select('SUM(usage.wordCount)', 'total')
      .where('usage.userId = :userId', { userId })
      .andWhere('usage.billingPeriodStart >= :start', { start: periodStart })
      .andWhere('usage.billingPeriodEnd <= :end', { end: periodEnd })
      .getRawOne();

    return parseInt(result?.total || '0', 10);
  }

  async getUsageHistory(userId: string, months = 6): Promise<any[]> {
    const results = [];

    for (let i = 0; i < months; i++) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const periodStart = startOfMonth(date);
      const periodEnd = endOfMonth(date);

      const result = await this.usageRepository
        .createQueryBuilder('usage')
        .select('SUM(usage.wordCount)', 'wordCount')
        .addSelect('SUM(usage.cost)', 'cost')
        .addSelect('COUNT(usage.id)', 'count')
        .where('usage.userId = :userId', { userId })
        .andWhere('usage.createdAt >= :start', { start: periodStart })
        .andWhere('usage.createdAt <= :end', { end: periodEnd })
        .getRawOne();

      results.push({
        period: periodStart.toISOString().substring(0, 7),
        wordCount: parseInt(result?.wordCount || '0', 10),
        cost: parseFloat(result?.cost || '0'),
        translationCount: parseInt(result?.count || '0', 10),
      });
    }

    return results.reverse();
  }

  async getAdminStats(): Promise<Record<string, any>> {
    const now = new Date();
    const periodStart = startOfMonth(now);
    const periodEnd = endOfMonth(now);

    const result = await this.usageRepository
      .createQueryBuilder('usage')
      .select('SUM(usage.wordCount)', 'totalWords')
      .addSelect('SUM(usage.cost)', 'totalCost')
      .addSelect('COUNT(DISTINCT usage.userId)', 'activeUsers')
      .addSelect('COUNT(usage.id)', 'totalTranslations')
      .where('usage.createdAt >= :start', { start: periodStart })
      .andWhere('usage.createdAt <= :end', { end: periodEnd })
      .getRawOne();

    return {
      monthlyWords: parseInt(result?.totalWords || '0', 10),
      monthlyCost: parseFloat(result?.totalCost || '0'),
      monthlyActiveUsers: parseInt(result?.activeUsers || '0', 10),
      monthlyTranslations: parseInt(result?.totalTranslations || '0', 10),
    };
  }
}
