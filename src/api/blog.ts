import type { BlogViewModel, RawBlogResponse } from '../types/blog';

const BASE_URL = 'https://qa7.parentune.com/api/blog/blogs/v4/blog';

export class BlogFetchError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'BlogFetchError';
  }
}

function formatDate(input: string): string {
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) return input;
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
  });
}

function normalize(raw: RawBlogResponse): BlogViewModel {
  return {
    id: raw.itemId,
    title: raw.title,
    excerptHtml: raw.summary ?? '',
    contentHtml: raw.description ?? '',
    coverImage: raw.thumbNail,
    ageGroup: raw.primaryAgeGroup ?? null,
    viewsCount: raw.viewsCount ?? null,
    author: {
      name: raw.bloggerName,
      avatar: raw.bloggerAvatar,
    },
    reviewer:
      raw.reviewedBy && raw.reviewedBy.name
        ? {
            name: raw.reviewedBy.name,
            designation: raw.reviewedBy.designation ?? '',
            avatar: raw.reviewedBy.avatar,
          }
        : null,
    publishedAt: formatDate(raw.pDate),
    updatedAt: raw.cdate ? formatDate(raw.cdate) : null,
    isPlusOnly: Boolean(raw.isProBlog) && raw.guestAccess === 0,
  };
}

export async function fetchBlog(
  itemId: number | string,
  signal?: AbortSignal,
): Promise<BlogViewModel> {
  const res = await fetch(`${BASE_URL}?itemId=${itemId}`, {
    signal,
    headers: {
      accept: 'application/json',
      'accept-language': 'en-US,en;q=0.9',
      lang: 'en',
      guestuid: '8903d41a83f5a70e92a27f62755631f8',
    },
  });

  if (!res.ok) {
    throw new BlogFetchError(`Failed to load blog (status ${res.status})`, res.status);
  }

  const raw = (await res.json()) as RawBlogResponse;
  return normalize(raw);
}
