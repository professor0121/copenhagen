export interface BlogCategory {
  slug: string;
  name: string;
  description: string;
  isYMYL?: boolean;
}

export interface BlogAuthor {
  name: string;
  role: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  categorySlug: string;
  publishedAt: string;
  updatedAt?: string;
  readingTimeMinutes: number;
  image: string;
  imageAlt: string;
  author: BlogAuthor;
  tags: string[];
  isYMYL?: boolean;
  sections: BlogSection[];
}

export interface BlogContentData {
  heading: string;
  subheading: string;
  categories: BlogCategory[];
  posts: BlogPost[];
}
