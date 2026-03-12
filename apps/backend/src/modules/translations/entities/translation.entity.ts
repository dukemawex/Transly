import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { User } from '../../users/entities/user.entity';

export enum TranslationStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  REVIEW = 'review',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  COMPLETED = 'completed',
}

export enum TranslationQuality {
  STANDARD = 'standard',
  PROFESSIONAL = 'professional',
  EXPERT = 'expert',
  CERTIFIED = 'certified',
}

@Entity('translations')
@Index(['projectId'])
@Index(['targetLanguage'])
@Index(['status'])
export class Translation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 10 })
  sourceLanguage: string;

  @Column({ length: 10 })
  targetLanguage: string;

  @Column({ type: 'text' })
  sourceText: string;

  @Column({ type: 'text', nullable: true })
  translatedText: string;

  @Column({
    type: 'enum',
    enum: TranslationStatus,
    default: TranslationStatus.PENDING,
  })
  status: TranslationStatus;

  @Column({
    type: 'enum',
    enum: TranslationQuality,
    default: TranslationQuality.STANDARD,
  })
  quality: TranslationQuality;

  @Column({ nullable: true, length: 255 })
  context: string;

  @Column({ nullable: true, length: 100 })
  key: string;

  @Column({ nullable: true, length: 100 })
  namespace: string;

  @Column({ default: 0, type: 'int' })
  wordCount: number;

  @Column({ default: 0, type: 'int' })
  characterCount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  cost: number;

  @Column({ nullable: true, type: 'text' })
  translatorNotes: string;

  @Column({ nullable: true, type: 'text' })
  reviewerNotes: string;

  @Column({ type: 'int', default: 0 })
  revisionCount: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  qualityScore: number;

  @Column({ nullable: true })
  projectId: string;

  @ManyToOne(() => Project, (project) => project.translations, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'projectId' })
  project: Project;

  @Column({ nullable: true })
  translatorId: string;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'translatorId' })
  translator: User;

  @Column({ nullable: true })
  reviewerId: string;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'reviewerId' })
  reviewer: User;

  @Column({ nullable: true, type: 'timestamp' })
  completedAt: Date;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
