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
import { User } from '../../users/entities/user.entity';
import { SubscriptionPlan } from '../../users/entities/user.entity';

export enum SubscriptionStatus {
  ACTIVE = 'active',
  TRIALING = 'trialing',
  PAST_DUE = 'past_due',
  CANCELLED = 'cancelled',
  UNPAID = 'unpaid',
  INCOMPLETE = 'incomplete',
  INCOMPLETE_EXPIRED = 'incomplete_expired',
}

export enum BillingInterval {
  MONTHLY = 'monthly',
  ANNUAL = 'annual',
}

@Entity('subscriptions')
@Index(['userId'])
@Index(['status'])
@Index(['stripeSubscriptionId'], { unique: true, sparse: true })
export class Subscription {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: SubscriptionPlan,
    default: SubscriptionPlan.FREE,
  })
  plan: SubscriptionPlan;

  @Column({
    type: 'enum',
    enum: SubscriptionStatus,
    default: SubscriptionStatus.ACTIVE,
  })
  status: SubscriptionStatus;

  @Column({
    type: 'enum',
    enum: BillingInterval,
    default: BillingInterval.MONTHLY,
  })
  billingInterval: BillingInterval;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  amount: number;

  @Column({ length: 3, default: 'USD' })
  currency: string;

  @Column({ nullable: true, length: 255 })
  stripeSubscriptionId: string;

  @Column({ nullable: true, length: 255 })
  stripePriceId: string;

  @Column({ nullable: true, length: 255 })
  stripeCustomerId: string;

  @Column({ nullable: true, length: 255 })
  stripeInvoiceId: string;

  @Column({ type: 'int', default: 0 })
  wordLimitMonthly: number;

  @Column({ type: 'int', default: 0 })
  wordsUsedThisMonth: number;

  @Column({ nullable: true, type: 'timestamp' })
  currentPeriodStart: Date;

  @Column({ nullable: true, type: 'timestamp' })
  currentPeriodEnd: Date;

  @Column({ nullable: true, type: 'timestamp' })
  trialStart: Date;

  @Column({ nullable: true, type: 'timestamp' })
  trialEnd: Date;

  @Column({ nullable: true, type: 'timestamp' })
  cancelledAt: Date;

  @Column({ nullable: true, type: 'timestamp' })
  cancelAt: Date;

  @Column({ default: false })
  cancelAtPeriodEnd: boolean;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @Column({ nullable: true })
  userId: string;

  @ManyToOne(() => User, (user) => user.subscriptions, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'userId' })
  user: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
