import type { Solution } from './solution.model.ts';

export const DEFAULT_IMAGE_URL = '/img/default-solution.PNG';
export const DEFAULT_VIDEO_URL = '/img/default-solution.mp4';

// Бэкенд отдаёт абсолютные ссылки на MinIO (localhost:9000); убираем origin,
// чтобы браузер запрашивал файлы через прокси Vite (/solution-assets).
const toProxyUrl = (url: string | null): string | null => {
  if (!url) return url;
  try {
    const parsed = new URL(url);
    return `${parsed.pathname}${parsed.search}`;
  } catch {
    return url;
  }
};

export const withProxyMedia = (solution: Solution): Solution => ({
  ...solution,
  imageUrl: toProxyUrl(solution.imageUrl),
  videoUrl: toProxyUrl(solution.videoUrl),
});
