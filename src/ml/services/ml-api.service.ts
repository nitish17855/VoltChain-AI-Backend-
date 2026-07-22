import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class MlApiService {
  private readonly logger = new Logger(MlApiService.name);
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl = this.configService.get<string>('mlApi.baseUrl');
    if (!this.baseUrl || this.baseUrl === 'http://CHANGE_ME') {
      this.logger.warn('ML_API_BASE_URL is not properly configured!');
    }
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    this.logger.debug(`POST request to ${url}`);
    const response = await lastValueFrom(
      this.httpService.post<T>(url, data, { timeout: 30000 })
    );
    return response.data;
  }

  async get<T>(endpoint: string, params?: Record<string, any>): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    this.logger.debug(`GET request to ${url} with params: ${JSON.stringify(params)}`);
    const response = await lastValueFrom(
      this.httpService.get<T>(url, { params, timeout: 30000 })
    );
    return response.data;
  }
}
