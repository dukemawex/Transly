import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Req,
  Headers,
  RawBodyRequest,
  HttpCode,
  HttpStatus,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { Request } from 'express';
import { BillingService } from './billing.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';
import { SubscriptionPlan } from '../users/entities/user.entity';
import { BillingInterval } from './entities/subscription.entity';
import {
  IsEnum, IsOptional, IsString,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

class UpgradeSubscriptionDto {
  @ApiProperty({ enum: SubscriptionPlan })
  @IsEnum(SubscriptionPlan)
  plan: SubscriptionPlan;

  @ApiProperty({ example: 'pm_1234567890' })
  @IsString()
  paymentMethodId: string;

  @ApiPropertyOptional({ enum: BillingInterval })
  @IsOptional()
  @IsEnum(BillingInterval)
  billingInterval?: BillingInterval;
}

@ApiTags('billing')
@Controller('billing')
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Get('subscription')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get current subscription' })
  @ApiResponse({ status: 200, description: 'Current subscription details' })
  getCurrentSubscription(@Req() req: Request) {
    const user = req.user as any;
    return this.billingService.getCurrentSubscription(user.id);
  }

  @Get('subscription/history')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get subscription history' })
  getSubscriptionHistory(@Req() req: Request) {
    const user = req.user as any;
    return this.billingService.getSubscriptionHistory(user.id);
  }

  @Post('subscription/upgrade')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Upgrade subscription plan' })
  @ApiResponse({ status: 200, description: 'Subscription upgraded successfully' })
  upgradeSubscription(
    @Body() upgradeDto: UpgradeSubscriptionDto,
    @Req() req: Request,
  ) {
    const user = req.user as any;
    return this.billingService.upgradeSubscription(
      user.id,
      upgradeDto.plan,
      upgradeDto.paymentMethodId,
      upgradeDto.billingInterval,
    );
  }

  @Post('subscription/cancel')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Cancel subscription' })
  cancelSubscription(
    @Body('cancelAtPeriodEnd') cancelAtPeriodEnd = true,
    @Req() req: Request,
  ) {
    const user = req.user as any;
    return this.billingService.cancelSubscription(user.id, cancelAtPeriodEnd);
  }

  @Post('webhook')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Stripe webhook handler' })
  async handleWebhook(
    @Req() req: RawBodyRequest<Request>,
    @Headers('stripe-signature') signature: string,
  ) {
    await this.billingService.handleWebhook(req.rawBody, signature);
    return { received: true };
  }
}
