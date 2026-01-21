# Termii NestJS SDK

A robust NestJS SDK for integrating Termii APIs (Messaging, Token, and Insights).

## Features
- **Messaging API**: Send single and bulk SMS, WhatsApp, and Voice messages.
- **Token API (OTP)**: Send and verify one-time passwords across multiple channels.
- **Insights API**: Retrieve wallet balance, message history, and check phone number DND status.
- **NestJS Native**: Supports synchronous and asynchronous module registration.

## Installation

```bash
npm install @octacondeveloper/termii
```

## Usage

### 1. Register Module

#### Synchronous Registration
```typescript
import { Module } from '@nestjs/common';
import { TermiiModule } from '@octacondeveloper/termii';

@Module({
  imports: [
    TermiiModule.forRoot({
      apiKey: 'YOUR_TERMII_API_KEY',
    }),
  ],
})
export class AppModule {}
```

#### Asynchronous Registration
```typescript
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TermiiModule } from '@octacondeveloper/termii';

@Module({
  imports: [
    TermiiModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        apiKey: configService.get('TERMII_API_KEY'),
      }),
      inject: [ConfigService],
    }),
  ],
})
export class AppModule {}
```

### 2. Inject and Use Service

```typescript
import { Injectable } from '@nestjs/common';
import { TermiiService, SendMessageDto } from '@octacondeveloper/termii';

@Injectable()
export class YourService {
  constructor(private readonly termiiService: TermiiService) {}

  async sendWelcomeSMS(to: string) {
    const payload: SendMessageDto = {
      to,
      from: 'YourBrand',
      sms: 'Welcome to our service!',
      type: 'plain',
      channel: 'generic',
    };
    return await this.termiiService.sendMessage(payload);
  }

  async verifyUserPhone(to: string, code: string) {
    // Note: pin_id should be stored from sendOtp response
    return await this.termiiService.verifyOtp({
      pin_id: '...', 
      pin: code
    });
  }
}
```

## API Reference

### Messaging
- `sendMessage(data: SendMessageDto)`
- `sendBulkMessage(data: SendBulkMessageDto)`

### Token (OTP)
- `sendOtp(data: SendOtpDto)`
- `verifyOtp(data: VerifyOtpDto)`

### Insights
- `getBalance()`
- `checkDnd(phoneNumber: string)`
- `getHistory()`
