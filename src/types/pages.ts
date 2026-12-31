export interface ArticlePageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ book?: string }>;
}

export interface BookDetailProps {
  params: Promise<{ slug: string }>;
}

export interface JournalPageProps {
  searchParams: Promise<{
    domain?: string;
    category?: string;
    q?: string;
  }>;
}

export interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export interface ResearchDetailProps {
  params: Promise<{ slug: string }>;
}

export interface ResearchPageProps {
  searchParams: Promise<{ domain?: string }>;
}
