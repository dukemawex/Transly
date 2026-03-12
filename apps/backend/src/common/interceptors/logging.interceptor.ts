import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request, Response } from 'express';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();
    const { method, url, ip } = request;
    const userAgent = request.get('user-agent') || '';
    const startTime = Date.now();
    const user = (request as any).user;

    return next.handle().pipe(
      tap({
        next: () => {
          const { statusCode } = response;
          const duration = Date.now() - startTime;
          const userId = user?.id || 'anonymous';

          this.logger.log(
            `${method} ${url} ${statusCode} ${duration}ms — user:${userId} ip:${ip} ua:${userAgent}`,
          );
        },
        error: (err) => {
          const duration = Date.now() - startTime;
          const status = err?.status || 500;
          this.logger.error(
            `${method} ${url} ${status} ${duration}ms — ${err?.message}`,
          );
        },
      }),
    );
  }
}
