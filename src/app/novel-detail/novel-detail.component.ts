import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Novel } from '@core/models/novel.model';
import { Chapter } from '@core/models/chapter.model';
import { PaginatedResult } from '@core/models/pagination.model';
import { NovelsService } from '@app/novels/novels.service';
import { NovelDetailService } from './novel-detail.service';
import { TagBadgeComponent } from '@app/shared/tag-badge/tag-badge.component';
import { PaginationComponent } from '@app/shared/pagination/pagination.component';

@Component({
  selector: 'app-novel-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, TagBadgeComponent, PaginationComponent],
  templateUrl: './novel-detail.component.html'
})
export class NovelDetailComponent implements OnInit {
  novel?: Novel;
  chaptersPaginated?: PaginatedResult<Chapter>;
  notFound = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private novelsService: NovelsService,
    private novelDetailService: NovelDetailService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      this.novel = this.novelsService.getNovelBySlug(slug);

      if (!this.novel) {
        this.notFound = true;
        return;
      }

      this.route.queryParams.subscribe(queryParams => {
        const page = parseInt(queryParams['page'] || '1', 10);
        this.loadChapters(slug, page);
      });
    });
  }

  loadChapters(slug: string, page: number): void {
    this.chaptersPaginated = this.novelDetailService.getChaptersByNovel(slug, page);
  }

  onPageChange(page: number): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page },
      queryParamsHandling: 'merge'
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  startReading(): void {
    if (this.novel) {
      this.router.navigate(['/novels', this.novel.slug, 'chapters', 1]);
    }
  }
}
