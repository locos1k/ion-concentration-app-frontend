import { isAxiosError } from 'axios';

export interface RequestFailure {
  status: number | null;
  offline: boolean;
}

const GATEWAY_ERRORS = [502, 503, 504];

// На GitHub Pages бэкенда нет: любой ответ /api — это 404 от хостинга статики.
const IS_GITHUB_PAGES =
  import.meta.env.PROD && window.location.hostname.endsWith('.github.io');

export const toRequestFailure = (error: unknown): RequestFailure => {
  if (isAxiosError(error)) {
    const status = error.response?.status ?? null;
    return {
      status,
      offline: IS_GITHUB_PAGES || status === null || GATEWAY_ERRORS.includes(status),
    };
  }
  return { status: null, offline: false };
};
