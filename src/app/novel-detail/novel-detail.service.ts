import { Injectable } from '@angular/core';
import { Chapter } from '@core/models/chapter.model';
import { PaginatedResult } from '@core/models/pagination.model';
import { CHAPTERS } from '@core/data/chapters.mock';

@Injectable({
  providedIn: 'root'
})
export class NovelDetailService {
  private readonly PAGE_SIZE = 20;

  getChaptersByNovel(novelSlug: string, page: number = 1, pageSize: number = this.PAGE_SIZE): PaginatedResult<Chapter> {
    const allChapters = CHAPTERS
      .filter(chapter => chapter.novelSlug === novelSlug)
      .sort((a, b) => a.chapterNumber - b.chapterNumber);

    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const items = allChapters.slice(startIndex, endIndex);

    return {
      items,
      totalItems: allChapters.length,
      currentPage: page,
      totalPages: Math.ceil(allChapters.length / pageSize),
      pageSize
    };
  }

  getChapter(novelSlug: string, chapterNumber: number): Chapter | undefined {
    return CHAPTERS.find(
      chapter => chapter.novelSlug === novelSlug && chapter.chapterNumber === chapterNumber
    );
  }

  getTotalChapters(novelSlug: string): number {
    return CHAPTERS.filter(chapter => chapter.novelSlug === novelSlug).length;
  }
}
