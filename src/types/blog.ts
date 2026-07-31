export interface RawBlogResponse {
  itemId: string;
  title: string;
  description: string;
  summary: string;
  thumbNail: string;
  bloggerName: string;
  bloggerAvatar: string;
  reviewedBy?: {
    name?: string;
    designation?: string;
    avatar?: string;
  };
  primaryAgeGroup?: string;
  viewsCount?: string;
  pDate: string;
  cdate: string;
  isProBlog?: boolean;
  guestAccess?: number;
  canViewBlog?: boolean;
}

/** Clean, UI-friendly shape the component actually renders. */
export interface BlogViewModel {
  id: string;
  title: string;
  excerptHtml: string;
  contentHtml: string;
  coverImage: string;
  ageGroup: string | null;
  viewsCount: string | null;
  author: { name: string; designation: string ; avatar: string };
  reviewer: { name: string; designation: string; avatar?: string } | null;
  publishedAt: string;
  updatedAt: string | null;
  isPlusOnly: boolean;
}
