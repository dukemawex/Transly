import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum UsageType {
  TRANSLATION = 'translation',
  API_CALL = 'api_call',
  DOCUMENT_UPLOAD = 'document_upload',
  WEBSITE_SCAN = 'website_scan',
}

@Entity('usage_records')
@Index(['userId'])
@Index(['type'])
@Index(['createdAt'])
@Index(['billingPeriodStart', 'billingPeriodEnd'])
export class UsageRecord {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: UsageType,
    default: UsageType.TRANSLATION,
  })
  type: UsageType;

  @Column({ type: 'int', default: 0 })
  wordCount: number;

  @Column({ type: 'int', default: 0 })
  characterCount: number;

  @Column({ nullable: true, length: 10 })
  sourceLanguage: string;

  @Column({ nullable: true, length: 10 })
  targetLanguage: string;

  @Column({ nullable: true, length: 255 })
  projectId: string;

  @Column({ nullable: true, length: 255 })
  translationId: string;

  @Column({ type: 'decimal', precision: 10, scale: 4, default: 0 })
  cost: number;

  @Column({ type: 'timestamp' })
  billingPeriodStart: Date;

  @Column({ type: 'timestamp' })
  billingPeriodEnd: Date;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @Column({ nullable: true })
  userId: string;

  @ManyToOne(() => User, (user) => user.usageRecords, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'userId' })
  user: User;

  @CreateDateColumn()
  createdAt: Date;
}
