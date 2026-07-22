import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';
import { AxiosError } from 'axios';
import { ERROR_MESSAGES } from '../constants/error-messages.constants';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: any = 'Internal server error';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      message = typeof exceptionResponse === 'string' ? exceptionResponse : (exceptionResponse as any).message || exceptionResponse;
    } else if (exception instanceof AxiosError) {
      // Map Axios errors from ML API to appropriate NestJS exceptions
      if (exception.code === 'ECONNABORTED' || exception.message.includes('timeout')) {
        status = HttpStatus.GATEWAY_TIMEOUT;
        message = ERROR_MESSAGES.GATEWAY_TIMEOUT;
      } else if (!exception.response) {
        status = HttpStatus.SERVICE_UNAVAILABLE;
        message = ERROR_MESSAGES.ML_API_UNAVAILABLE;
      } else {
        status = HttpStatus.BAD_GATEWAY;
        message = ERROR_MESSAGES.BAD_GATEWAY;
      }
      // Log failure (without exposing internal python traces)
      console.error(`[AxiosError] URL: ${exception.config?.url} | Status: ${exception.response?.status} | Message: ${exception.message}`);
    } else if (exception instanceof Error) {
      console.error(`[Error] ${exception.message}`);
    }

    response.status(status).json({
      success: false,
      message: message,
      statusCode: status,
    });
  }
}
