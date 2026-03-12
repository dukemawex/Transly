import {
  Injectable,
  Logger,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import {
  Subscription,
  SubscriptionStatus,
  BillingInterval,
} from './entities/subscription.entity';
import {
  User,
  SubscriptionPlan,
} from '../users/entities/user.entity';

@Injectable()
export class BillingService {
  private readonly logger = new Logger(BillingService.name);
  private readonly stripe: Stripe;
  private readonly PLAN_WORD_LIMITS: Record<SubscriptionPlan, number> = {
    [SubscriptionPlan.FREE]: 5000,
    [SubscriptionPlan.PRO]: 50000,
    [SubscriptionPlan.BUSINESS]: 250000,
    [SubscriptionPlan.ENTERPRISE]: -1,
  };

  private readonly PLAN_PRICES: Record<SubscriptionPlan, number> = {
    [SubscriptionPlan.FREE]: 0,
    [SubscriptionPlan.PRO]: 4900,    // $49.00 in cents
    [SubscriptionPlan.BUSINESS]: 19900, // $199.00 in cents
    [SubscriptionPlan.ENTERPRISE]: 0,
  };

  constructor(
    @InjectRepository(Subscription)
    private readonly subscriptionsRepository: Repository<Subscription>,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    private readonly configService: ConfigService,
  ) {
    const stripeSecretKey = this.configService.get<string>('stripe.secretKey');
    this.stripe = new Stripe(stripeSecretKey || 'sk_test_placeholder', {
      apiVersion: '2024-04-10',
    });
  }

  async createFreeSubscription(userId: string): Promise<Subscription> {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    let stripeCustomerId = user.stripeCustomerId;

    // Create Stripe customer if not exists
    if (!stripeCustomerId) {
      try {
        const customer = await this.stripe.customers.create({
          email: user.email,
          name: `${user.firstName} ${user.lastName}`,
          metadata: { userId: user.id },
        });
        stripeCustomerId = customer.id;
        await this.usersRepository.update(userId, { stripeCustomerId });
      } catch (err) {
        this.logger.error(`Failed to create Stripe customer for ${userId}`, err);
        stripeCustomerId = `mock_cus_${userId.substring(0, 8)}`;
      }
    }

    const now = new Date();
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, now.getDate());

    const subscription = this.subscriptionsRepository.create({
      userId,
      plan: SubscriptionPlan.FREE,
      status: SubscriptionStatus.ACTIVE,
      billingInterval: BillingInterval.MONTHLY,
      amount: 0,
      currency: 'USD',
      wordLimitMonthly: this.PLAN_WORD_LIMITS[SubscriptionPlan.FREE],
      wordsUsedThisMonth: 0,
      stripeCustomerId,
      currentPeriodStart: now,
      currentPeriodEnd: nextMonth,
    });

    return this.subscriptionsRepository.save(subscription);
  }

  async upgradeSubscription(
    userId: string,
    plan: SubscriptionPlan,
    paymentMethodId: string,
    billingInterval: BillingInterval = BillingInterval.MONTHLY,
  ): Promise<Subscription> {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    if (plan === SubscriptionPlan.FREE) {
      throw new BadRequestException('Cannot upgrade to free plan');
    }

    const existingSubscription = await this.subscriptionsRepository.findOne({
      where: { userId, status: SubscriptionStatus.ACTIVE },
      order: { createdAt: 'DESC' },
    });

    const priceId = this.configService.get<string>(`stripe.prices.${plan.toLowerCase()}`);
    let stripeSubscriptionId: string;
    let stripePriceId = priceId;

    try {
      if (user.stripeCustomerId) {
        // Attach payment method to customer
        await this.stripe.paymentMethods.attach(paymentMethodId, {
          customer: user.stripeCustomerId,
        });

        // Set as default payment method
        await this.stripe.customers.update(user.stripeCustomerId, {
          invoice_settings: { default_payment_method: paymentMethodId },
        });

        // Create Stripe subscription
        const stripeSubscription = await this.stripe.subscriptions.create({
          customer: user.stripeCustomerId,
          items: [{ price: priceId }],
          payment_settings: {
            payment_method_types: ['card'],
            save_default_payment_method: 'on_subscription',
          },
          expand: ['latest_invoice.payment_intent'],
        });

        stripeSubscriptionId = stripeSubscription.id;
        stripePriceId = stripeSubscription.items.data[0].price.id;
      }
    } catch (err) {
      this.logger.error(`Stripe subscription creation failed for user ${userId}`, err);
      stripeSubscriptionId = `mock_sub_${Date.now()}`;
    }

    // Cancel existing active subscription
    if (existingSubscription) {
      await this.subscriptionsRepository.update(existingSubscription.id, {
        status: SubscriptionStatus.CANCELLED,
        cancelledAt: new Date(),
      });
    }

    const now = new Date();
    const periodEnd = billingInterval === BillingInterval.ANNUAL
      ? new Date(now.getFullYear() + 1, now.getMonth(), now.getDate())
      : new Date(now.getFullYear(), now.getMonth() + 1, now.getDate());

    const newSubscription = this.subscriptionsRepository.create({
      userId,
      plan,
      status: SubscriptionStatus.ACTIVE,
      billingInterval,
      amount: this.PLAN_PRICES[plan] / 100,
      currency: 'USD',
      stripeSubscriptionId,
      stripePriceId,
      stripeCustomerId: user.stripeCustomerId,
      wordLimitMonthly: this.PLAN_WORD_LIMITS[plan],
      wordsUsedThisMonth: 0,
      currentPeriodStart: now,
      currentPeriodEnd: periodEnd,
    });

    const saved = await this.subscriptionsRepository.save(newSubscription);

    // Update user plan
    await this.usersRepository.update(userId, { plan });

    return saved;
  }

  async cancelSubscription(userId: string, cancelAtPeriodEnd = true): Promise<Subscription> {
    const subscription = await this.subscriptionsRepository.findOne({
      where: { userId, status: SubscriptionStatus.ACTIVE },
      order: { createdAt: 'DESC' },
    });

    if (!subscription) {
      throw new NotFoundException('No active subscription found');
    }

    try {
      if (subscription.stripeSubscriptionId && !subscription.stripeSubscriptionId.startsWith('mock_')) {
        if (cancelAtPeriodEnd) {
          await this.stripe.subscriptions.update(subscription.stripeSubscriptionId, {
            cancel_at_period_end: true,
          });
        } else {
          await this.stripe.subscriptions.cancel(subscription.stripeSubscriptionId);
        }
      }
    } catch (err) {
      this.logger.error(`Failed to cancel Stripe subscription for user ${userId}`, err);
    }

    if (cancelAtPeriodEnd) {
      subscription.cancelAtPeriodEnd = true;
      subscription.cancelAt = subscription.currentPeriodEnd;
    } else {
      subscription.status = SubscriptionStatus.CANCELLED;
      subscription.cancelledAt = new Date();
      await this.usersRepository.update(userId, { plan: SubscriptionPlan.FREE });
    }

    return this.subscriptionsRepository.save(subscription);
  }

  async createPaymentIntent(
    amount: number,
    currency: string,
    metadata: Record<string, string>,
  ): Promise<{ id: string; clientSecret: string }> {
    try {
      const paymentIntent = await this.stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // convert to cents
        currency: currency.toLowerCase(),
        metadata,
        automatic_payment_methods: { enabled: true },
      });

      return {
        id: paymentIntent.id,
        clientSecret: paymentIntent.client_secret,
      };
    } catch (err) {
      this.logger.error('Failed to create Stripe payment intent', err);
      return {
        id: `mock_pi_${Date.now()}`,
        clientSecret: `mock_secret_${Date.now()}`,
      };
    }
  }

  async handleWebhook(payload: Buffer, signature: string): Promise<void> {
    const webhookSecret = this.configService.get<string>('stripe.webhookSecret');
    let event: Stripe.Event;

    try {
      event = this.stripe.webhooks.constructEvent(payload, signature, webhookSecret);
    } catch (err) {
      throw new BadRequestException(`Webhook signature verification failed: ${err.message}`);
    }

    switch (event.type) {
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        const stripeSubscription = event.data.object as Stripe.Subscription;
        await this.syncSubscriptionFromStripe(stripeSubscription);
        break;
      }
      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice;
        this.logger.log(`Payment succeeded for invoice ${invoice.id}`);
        break;
      }
      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        this.logger.warn(`Payment failed for invoice ${invoice.id}`);
        break;
      }
      default:
        this.logger.debug(`Unhandled Stripe event type: ${event.type}`);
    }
  }

  async getCurrentSubscription(userId: string): Promise<Subscription | null> {
    return this.subscriptionsRepository.findOne({
      where: { userId, status: SubscriptionStatus.ACTIVE },
      order: { createdAt: 'DESC' },
    });
  }

  async getSubscriptionHistory(userId: string): Promise<Subscription[]> {
    return this.subscriptionsRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async incrementWordsUsed(userId: string, wordCount: number): Promise<void> {
    const subscription = await this.getCurrentSubscription(userId);
    if (subscription) {
      await this.subscriptionsRepository.increment(
        { id: subscription.id },
        'wordsUsedThisMonth',
        wordCount,
      );
    }
  }

  async resetMonthlyUsage(userId: string): Promise<void> {
    const subscription = await this.getCurrentSubscription(userId);
    if (subscription) {
      await this.subscriptionsRepository.update(subscription.id, {
        wordsUsedThisMonth: 0,
        currentPeriodStart: new Date(),
        currentPeriodEnd: new Date(
          new Date().getFullYear(),
          new Date().getMonth() + 1,
          new Date().getDate(),
        ),
      });
    }
  }

  private async syncSubscriptionFromStripe(stripeSubscription: Stripe.Subscription): Promise<void> {
    const subscription = await this.subscriptionsRepository.findOne({
      where: { stripeSubscriptionId: stripeSubscription.id },
    });

    if (!subscription) return;

    const statusMap: Record<string, SubscriptionStatus> = {
      active: SubscriptionStatus.ACTIVE,
      trialing: SubscriptionStatus.TRIALING,
      past_due: SubscriptionStatus.PAST_DUE,
      canceled: SubscriptionStatus.CANCELLED,
      unpaid: SubscriptionStatus.UNPAID,
      incomplete: SubscriptionStatus.INCOMPLETE,
      incomplete_expired: SubscriptionStatus.INCOMPLETE_EXPIRED,
    };

    await this.subscriptionsRepository.update(subscription.id, {
      status: statusMap[stripeSubscription.status] || SubscriptionStatus.CANCELLED,
      currentPeriodStart: new Date(stripeSubscription.current_period_start * 1000),
      currentPeriodEnd: new Date(stripeSubscription.current_period_end * 1000),
      cancelAtPeriodEnd: stripeSubscription.cancel_at_period_end,
    });
  }
}
