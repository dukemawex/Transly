import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus, PaymentStatus } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { ProjectsService } from '../projects/projects.service';
import { BillingService } from '../billing/billing.service';
import { UserRole } from '../users/entities/user.entity';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);
  private readonly PRICE_PER_WORD_USD = 0.08;
  private readonly LANGUAGE_MULTIPLIER = 1.0;

  constructor(
    @InjectRepository(Order)
    private readonly ordersRepository: Repository<Order>,
    private readonly projectsService: ProjectsService,
    private readonly billingService: BillingService,
  ) {}

  async create(createOrderDto: CreateOrderDto, userId: string, userRole: UserRole): Promise<Order> {
    const project = await this.projectsService.findOne(
      createOrderDto.projectId,
      userId,
      userRole,
    );

    const wordCount = createOrderDto.wordCount || project.totalWords || 1000;
    const langCount = createOrderDto.targetLanguages.length;
    const subtotal = wordCount * langCount * this.PRICE_PER_WORD_USD;
    const tax = subtotal * 0.0;
    const total = subtotal + tax;

    const orderNumber = `TRN-${Date.now()}-${uuidv4().substring(0, 6).toUpperCase()}`;

    const order = this.ordersRepository.create({
      orderNumber,
      userId,
      projectId: createOrderDto.projectId,
      targetLanguages: createOrderDto.targetLanguages,
      wordCount,
      subtotal: parseFloat(subtotal.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
      notes: createOrderDto.notes,
      status: OrderStatus.PENDING,
      paymentStatus: PaymentStatus.PENDING,
    });

    const savedOrder = await this.ordersRepository.save(order);

    // Create Stripe payment intent
    try {
      const paymentIntent = await this.billingService.createPaymentIntent(
        total,
        'USD',
        { orderId: savedOrder.id, userId, projectId: createOrderDto.projectId },
      );
      await this.ordersRepository.update(savedOrder.id, {
        stripePaymentIntentId: paymentIntent.id,
      });
      savedOrder.stripePaymentIntentId = paymentIntent.id;
    } catch (err) {
      this.logger.error(`Failed to create payment intent for order ${savedOrder.id}`, err);
    }

    return savedOrder;
  }

  async findAll(userId?: string, userRole?: UserRole, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const qb = this.ordersRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.project', 'project')
      .orderBy('order.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    if (userRole !== UserRole.ADMIN) {
      qb.where('order.userId = :userId', { userId });
    }

    const [data, total] = await qb.getManyAndCount();
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string, userId?: string, userRole?: UserRole): Promise<Order> {
    const order = await this.ordersRepository.findOne({
      where: { id },
      relations: ['project', 'user'],
    });

    if (!order) throw new NotFoundException(`Order ${id} not found`);

    if (userRole !== UserRole.ADMIN && order.userId !== userId) {
      throw new NotFoundException(`Order ${id} not found`);
    }

    return order;
  }

  async confirmPayment(orderId: string, paymentIntentId: string): Promise<Order> {
    const order = await this.ordersRepository.findOne({ where: { id: orderId } });
    if (!order) throw new NotFoundException(`Order ${orderId} not found`);

    order.status = OrderStatus.CONFIRMED;
    order.paymentStatus = PaymentStatus.PAID;
    order.paidAt = new Date();
    order.stripePaymentIntentId = paymentIntentId;

    return this.ordersRepository.save(order);
  }

  async cancelOrder(id: string, userId: string, userRole: UserRole, reason?: string): Promise<Order> {
    const order = await this.findOne(id, userId, userRole);

    if (order.status === OrderStatus.COMPLETED) {
      throw new BadRequestException('Cannot cancel a completed order');
    }

    if (order.status === OrderStatus.CANCELLED) {
      throw new BadRequestException('Order is already cancelled');
    }

    order.status = OrderStatus.CANCELLED;
    order.cancellationReason = reason;

    return this.ordersRepository.save(order);
  }

  async getRevenueStats(): Promise<Record<string, any>> {
    const result = await this.ordersRepository
      .createQueryBuilder('order')
      .select('SUM(order.total)', 'totalRevenue')
      .addSelect('COUNT(order.id)', 'totalOrders')
      .addSelect('AVG(order.total)', 'averageOrderValue')
      .where('order.paymentStatus = :status', { status: PaymentStatus.PAID })
      .getRawOne();

    return {
      totalRevenue: parseFloat(result.totalRevenue || '0'),
      totalOrders: parseInt(result.totalOrders || '0', 10),
      averageOrderValue: parseFloat(result.averageOrderValue || '0'),
    };
  }
}
