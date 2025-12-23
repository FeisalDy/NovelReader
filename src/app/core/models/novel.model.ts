export interface Novel {
  id: number;
  slug: string;
  title: string;
  coverImage: string;
  tags: string[];
  synopsis: string;
  wordCount: number;
  status: 'Ongoing' | 'Completed';
  totalChapters: number;
  lastUpdated: string;
  genreSlugs: string[];
}
