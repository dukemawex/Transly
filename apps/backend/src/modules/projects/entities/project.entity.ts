import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Translation } from '../../translations/entities/translation.entity';
import { Order } from '../../orders/entities/order.entity';

export enum ProjectStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  ARCHIVED = 'archived',
  CANCELLED = 'cancelled',
}

export enum ProjectType {
  DOCUMENT = 'document',
  WEBSITE = 'website',
  API = 'api',
  SOFTWARE = 'software',
  MARKETING = 'marketing',
  LEGAL = 'legal',
  MEDICAL = 'medical',
}

@Entity('projects')
@Index(['ownerId'])
@Index(['status'])
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: ProjectType,
    default: ProjectType.DOCUMENT,
  })
  type: ProjectType;

  @Column({
    type: 'enum',
    enum: ProjectStatus,
    default: ProjectStatus.DRAFT,
  })
  status: ProjectStatus;

  @Column({ length: 10 })
  sourceLanguage: string;

  @Column({ type: 'simple-array' })
  targetLanguages: string[];

  @Column({ default: 0, type: 'int' })
  totalWords: number;

  @Column({ default: 0, type: 'int' })
  translatedWords: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  progressPercent: number;

  @Column({ type: 'decimal', precision: 10, scale: 4, default: 0 })
  pricePerWord: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  estimatedCost: number;

  @Column({ nullable: true, length: 500 })
  fileUrl: string;

  @Column({ nullable: true, length: 255 })
  originalFileName: string;

  @Column({ nullable: true, length: 50 })
  fileType: string;

  @Column({ nullable: true, type: 'timestamp' })
  deadline: Date;

  @Column({ nullable: true, type: 'timestamp' })
  completedAt: Date;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @Column({ nullable: true })
  ownerId: string;

  @ManyToOne(() => User, (user) => user.projects, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  @JoinColumn({ name: 'ownerId' })
  owner: User;

  @OneToMany(() => Translation, (translation) => translation.project, {
    cascade: true,
  })
  translations: Translation[];

  @OneToMany(() => Order, (order) => order.project)
  orders: Order[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
