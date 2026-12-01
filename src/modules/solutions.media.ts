import type { Solution } from './solution.model.ts';

// На GitHub Pages приложение живёт под /<repo>/, поэтому пути к статике
// из public должны учитывать base (в dev BASE_URL = '/').
export const assetUrl = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const DEFAULT_IMAGE_URL = assetUrl('/img/default-solution.PNG');
export const DEFAULT_VIDEO_URL = assetUrl('/img/default-solution.mp4');
export const LIKE_ICON_URL = assetUrl('/img/solution-like-icon.png');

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
