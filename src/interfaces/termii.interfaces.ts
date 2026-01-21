export interface TermiiModuleOptions {
    apiKey: string;
    baseUrl?: string;
}

export interface SendMessageDto {
    to: string;
    from: string;
    sms: string;
    type: 'plain' | 'unicode' | 'encrypted';
    channel: 'generic' | 'dnd' | 'whatsapp' | 'voice';
    media?: {
        url: string;
        caption: string;
    };
}

export interface SendBulkMessageDto {
    to: string[];
    from: string;
    sms: string;
    type: 'plain' | 'unicode' | 'encrypted';
    channel: 'generic' | 'dnd' | 'whatsapp' | 'voice';
}

export interface SendOtpDto {
    to: string;
    from: string;
    message_type: 'NUMERIC' | 'ALPHANUMERIC';
    channel: 'generic' | 'dnd' | 'whatsapp' | 'voice' | 'email';
    pin_attempts: number;
    pin_time_to_live: number;
    pin_length: number;
    pin_placeholder: string;
    message_text: string;
    pin_type: 'NUMERIC' | 'ALPHANUMERIC';
}

export interface VerifyOtpDto {
    pin_id: string;
    pin: string;
}

export interface TermiiResponse {
    message: string;
    status: string;
    [key: string]: any;
}

export interface BalanceResponse {
    application: string;
    balance: number;
    currency: string;
    user: string;
}

export interface HistoryItem {
    sender?: string;
    receiver: string;
    message: string;
    amount: number;
    reroute: number;
    status: string;
    sms_type: string;
    send_by: string;
    message_id: string;
    created_at: string;
}
