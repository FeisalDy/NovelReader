import { Injectable } from '@angular/core';
import { Novel } from '@core/models/novel.model';
import { NOVELS } from '@core/data/novels.mock';

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  getFeaturedNovel(): Novel {
    return NOVELS[0];
  }

  getLatestNovels(count: number = 6): Novel[] {
    // Sort by lastUpdated and return the most recent
    return [...NOVELS]
      .sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime())
      .slice(0, count);
  }

  getPopularNovels(count: number = 6): Novel[] {
    // For mock purposes, sort by word count as a proxy for popularity
    return [...NOVELS]
      .sort((a, b) => b.wordCount - a.wordCount)
      .slice(0, count);
  }
}
