import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { SentMessageInfo } from 'nodemailer';

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private transporter: nodemailer.Transporter;

  constructor(private readonly configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('email.host', 'smtp.sendgrid.net'),
      port: this.configService.get<number>('email.port', 587),
      secure: false,
      auth: {
        user: this.configService.get<string>('email.user', ''),
        pass: this.configService.get<string>('email.password', ''),
      },
    });
  }

  async sendEmail(options: EmailOptions): Promise<void> {
    const from = `"${this.configService.get('email.fromName', 'Transly')}" <${this.configService.get('email.from', 'noreply@transly.io')}>`;

    try {
      await this.transporter.sendMail({
        from,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text,
      });
      this.logger.log(`Email sent to ${options.to}: ${options.subject}`);
    } catch (err) {
      this.logger.error(`Failed to send email to ${options.to}`, err);
    }
  }

  async sendWelcomeEmail(
    email: string,
    firstName: string,
    verificationToken: string,
  ): Promise<void> {
    const appUrl = this.configService.get<string>('app.url', 'https://app.transly.io');
    const verifyUrl = `${appUrl}/verify-email?token=${verificationToken}`;

    await this.sendEmail({
      to: email,
      subject: 'Welcome to Transly — Verify Your Email',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #2563eb;">Welcome to Transly, ${firstName}! 🌍</h1>
          <p>Thank you for signing up for Transly — your professional translation platform.</p>
          <p>Please verify your email address to get started:</p>
          <a href="${verifyUrl}" 
             style="display: inline-block; background: #2563eb; color: white; padding: 12px 24px; 
                    border-radius: 6px; text-decoration: none; margin: 16px 0;">
            Verify Email Address
          </a>
          <p style="color: #6b7280; font-size: 14px;">
            If you did not create an account, please ignore this email.
          </p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
          <p style="color: #6b7280; font-size: 12px;">
            © ${new Date().getFullYear()} Transly. All rights reserved.
          </p>
        </div>
      `,
      text: `Welcome to Transly, ${firstName}! Please verify your email: ${verifyUrl}`,
    });
  }

  async sendPasswordResetEmail(
    email: string,
    firstName: string,
    resetToken: string,
  ): Promise<void> {
    const appUrl = 'https://app.transly.io';
    const resetUrl = `${appUrl}/reset-password?token=${resetToken}`;

    await this.sendEmail({
      to: email,
      subject: 'Reset Your Transly Password',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #2563eb;">Reset Your Password</h1>
          <p>Hi ${firstName},</p>
          <p>You requested a password reset for your Transly account.</p>
          <p>Click the button below to reset your password (expires in 1 hour):</p>
          <a href="${resetUrl}" 
             style="display: inline-block; background: #dc2626; color: white; padding: 12px 24px; 
                    border-radius: 6px; text-decoration: none; margin: 16px 0;">
            Reset Password
          </a>
          <p style="color: #6b7280; font-size: 14px;">
            If you did not request a password reset, please ignore this email. Your password will not change.
          </p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
          <p style="color: #6b7280; font-size: 12px;">
            © ${new Date().getFullYear()} Transly. All rights reserved.
          </p>
        </div>
      `,
      text: `Reset your Transly password: ${resetUrl} (expires in 1 hour)`,
    });
  }

  async sendOrderConfirmationEmail(
    email: string,
    firstName: string,
    orderNumber: string,
    total: number,
    targetLanguages: string[],
  ): Promise<void> {
    await this.sendEmail({
      to: email,
      subject: `Order Confirmed — ${orderNumber}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #2563eb;">Order Confirmed ✓</h1>
          <p>Hi ${firstName},</p>
          <p>Your translation order <strong>${orderNumber}</strong> has been confirmed.</p>
          <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Order Number</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${orderNumber}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Target Languages</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${targetLanguages.join(', ')}</td>
            </tr>
            <tr>
              <td style="padding: 8px;"><strong>Total</strong></td>
              <td style="padding: 8px;">$${total.toFixed(2)} USD</td>
            </tr>
          </table>
          <p>We will notify you when your translations are ready.</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
          <p style="color: #6b7280; font-size: 12px;">
            © ${new Date().getFullYear()} Transly. All rights reserved.
          </p>
        </div>
      `,
    });
  }

  async sendTranslationCompletedEmail(
    email: string,
    firstName: string,
    projectName: string,
    targetLanguage: string,
  ): Promise<void> {
    await this.sendEmail({
      to: email,
      subject: `Translation Complete — ${projectName} (${targetLanguage})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #16a34a;">Translation Complete! 🎉</h1>
          <p>Hi ${firstName},</p>
          <p>Your translation for project <strong>"${projectName}"</strong> into <strong>${targetLanguage}</strong> has been completed and approved.</p>
          <a href="https://app.transly.io/projects" 
             style="display: inline-block; background: #16a34a; color: white; padding: 12px 24px; 
                    border-radius: 6px; text-decoration: none; margin: 16px 0;">
            View Translation
          </a>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
          <p style="color: #6b7280; font-size: 12px;">
            © ${new Date().getFullYear()} Transly. All rights reserved.
          </p>
        </div>
      `,
    });
  }
}
