import { SetMetadata } from '@nestjs/common';

export const RAW_RESPONSE_KEY = 'rawResponse';

/**
 * Trả nguyên object của handler, không bọc trong { success, message, data }.
 * Dùng cho endpoint hạ tầng như /health để giám sát đọc được thẳng `status`.
 */
export const RawResponse = () => SetMetadata(RAW_RESPONSE_KEY, true);
