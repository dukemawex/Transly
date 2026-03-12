import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UseGuards,
  Req,
  Query,
  HttpCode,
  HttpStatus,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { Request } from 'express';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('orders')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('access-token')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new order' })
  @ApiResponse({ status: 201, description: 'Order created' })
  create(@Body() createOrderDto: CreateOrderDto, @Req() req: Request) {
    const user = req.user as any;
    return this.ordersService.create(createOrderDto, user.id, user.role);
  }

  @Get()
  @ApiOperation({ summary: 'List orders' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  findAll(
    @Req() req: Request,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    const user = req.user as any;
    return this.ordersService.findAll(user.id, user.role, page, limit);
  }

  @Get('revenue')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Get revenue statistics (admin only)' })
  getRevenueStats() {
    return this.ordersService.getRevenueStats();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an order by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @Req() req: Request) {
    const user = req.user as any;
    return this.ordersService.findOne(id, user.id, user.role);
  }

  @Patch(':id/confirm-payment')
  @ApiOperation({ summary: 'Confirm payment for an order' })
  confirmPayment(
    @Param('id', ParseUUIDPipe) id: string,
    @Body('paymentIntentId') paymentIntentId: string,
  ) {
    return this.ordersService.confirmPayment(id, paymentIntentId);
  }

  @Patch(':id/cancel')
  @ApiOperation({ summary: 'Cancel an order' })
  cancel(
    @Param('id', ParseUUIDPipe) id: string,
    @Body('reason') reason: string,
    @Req() req: Request,
  ) {
    const user = req.user as any;
    return this.ordersService.cancelOrder(id, user.id, user.role, reason);
  }
}
