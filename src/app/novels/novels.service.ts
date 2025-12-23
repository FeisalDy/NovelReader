import { Injectable } from '@angular/core';
import { Novel } from '@core/models/novel.model';
import { PaginatedResult } from '@core/models/pagination.model';
import { NOVELS } from '@core/data/novels.mock';

@Injectable({
  providedIn: 'root'
})
export class NovelsService {
  private readonly PAGE_SIZE = 9;

  getNovels(page: number = 1, pageSize: number = this.PAGE_SIZE): PaginatedResult<Novel> {
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const items = NOVELS.slice(startIndex, endIndex);

    return {
      items,
      totalItems: NOVELS.length,
      currentPage: page,
      totalPages: Math.ceil(NOVELS.length / pageSize),
      pageSize
    };
  }

  getNovelBySlug(slug: string): Novel | undefined {
    return NOVELS.find(novel => novel.slug === slug);
  }

  getNovelsByGenre(genreSlug: string, page: number = 1, pageSize: number = this.PAGE_SIZE): PaginatedResult<Novel> {
    const filtered = NOVELS.filter(novel => novel.genreSlugs.includes(genreSlug));
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const items = filtered.slice(startIndex, endIndex);

    return {
      items,
      totalItems: filtered.length,
      currentPage: page,
      totalPages: Math.ceil(filtered.length / pageSize),
      pageSize
    };
  }

  searchNovels(query: string, page: number = 1, pageSize: number = this.PAGE_SIZE): PaginatedResult<Novel> {
    const searchTerm = query.toLowerCase();
    const filtered = NOVELS.filter(novel =>
      novel.title.toLowerCase().includes(searchTerm) ||
      novel.synopsis.toLowerCase().includes(searchTerm) ||
      novel.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );

    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const items = filtered.slice(startIndex, endIndex);

    return {
      items,
      totalItems: filtered.length,
      currentPage: page,
      totalPages: Math.ceil(filtered.length / pageSize),
      pageSize
    };
  }
}
