import { Injectable, Inject, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from 'rxjs';
import {
    TERMII_MODULE_OPTIONS,
    TERMII_BASE_URL,
    TERMII_ENDPOINTS
} from './constants/termii.constants';
import {
    TermiiModuleOptions,
    SendMessageDto,
    SendBulkMessageDto,
    SendOtpDto,
    VerifyOtpDto,
    TermiiResponse,
    BalanceResponse,
    HistoryItem
} from './interfaces/termii.interfaces';

@Injectable()
export class TermiiService {
    private readonly logger = new Logger(TermiiService.name);
    private readonly baseUrl: string;

    constructor(
        @Inject(TERMII_MODULE_OPTIONS) private options: TermiiModuleOptions,
        private readonly httpService: HttpService,
    ) {
        this.baseUrl = options.baseUrl || TERMII_BASE_URL;
    }

    private getUrl(endpoint: string): string {
        return `${this.baseUrl}${endpoint}`;
    }

    private async post<T>(endpoint: string, data: any): Promise<T> {
        const url = this.getUrl(endpoint);
        try {
            const response = await lastValueFrom(
                this.httpService.post(url, {
                    ...data,
                    api_key: this.options.apiKey,
                })
            );
            return response.data;
        } catch (error) {
            this.logger.error(`Error in Termii POST request to ${endpoint}: ${error.message}`);
            throw error;
        }
    }

    private async get<T>(endpoint: string, params: any = {}): Promise<T> {
        const url = this.getUrl(endpoint);
        try {
            const response = await lastValueFrom(
                this.httpService.get(url, {
                    params: {
                        ...params,
                        api_key: this.options.apiKey,
                    },
                })
            );
            return response.data;
        } catch (error) {
            this.logger.error(`Error in Termii GET request to ${endpoint}: ${error.message}`);
            throw error;
        }
    }

    /**
     * Send a single message
     */
    async sendMessage(data: SendMessageDto): Promise<TermiiResponse> {
        return this.post<TermiiResponse>(TERMII_ENDPOINTS.SEND_MESSAGE, data);
    }

    /**
     * Send bulk messages
     */
    async sendBulkMessage(data: SendBulkMessageDto): Promise<TermiiResponse> {
        return this.post<TermiiResponse>(TERMII_ENDPOINTS.SEND_BULK_MESSAGE, data);
    }

    /**
     * Send OTP
     */
    async sendOtp(data: SendOtpDto): Promise<TermiiResponse> {
        return this.post<TermiiResponse>(TERMII_ENDPOINTS.SEND_OTP, data);
    }

    /**
     * Verify OTP
     */
    async verifyOtp(data: VerifyOtpDto): Promise<TermiiResponse> {
        return this.post<TermiiResponse>(TERMII_ENDPOINTS.VERIFY_OTP, data);
    }

    /**
     * Get wallet balance
     */
    async getBalance(): Promise<BalanceResponse> {
        return this.get<BalanceResponse>(TERMII_ENDPOINTS.GET_BALANCE);
    }

    /**
     * Check DND status of a phone number
     */
    async checkDnd(phoneNumber: string): Promise<any> {
        return this.get(TERMII_ENDPOINTS.SEARCH_PHONE, { phone_number: phoneNumber });
    }

    /**
     * Get message history
     */
    async getHistory(): Promise<HistoryItem[]> {
        return this.get<HistoryItem[]>(TERMII_ENDPOINTS.GET_HISTORY);
    }
}
