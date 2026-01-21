export const TERMII_BASE_URL = 'https://api.ng.termii.com'; // Default base URL, though it can vary

export const TERMII_ENDPOINTS = {
    SEND_MESSAGE: '/api/sms/send',
    SEND_BULK_MESSAGE: '/api/sms/send/bulk',
    SEND_OTP: '/api/sms/otp/send',
    VERIFY_OTP: '/api/sms/otp/verify',
    GET_BALANCE: '/api/get-balance',
    SEARCH_PHONE: '/api/check/dnd',
    GET_HISTORY: '/api/sms/inbox',
};

export const TERMII_MODULE_OPTIONS = 'TERMII_MODULE_OPTIONS';
