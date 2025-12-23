import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PaginatedResult } from '@core/models/pagination.model';
import { Novel } from '@core/models/novel.model';
import { NovelsService } from '@app/novels/novels.service';
import { NovelCardComponent } from '@app/shared/novel-card/novel-card.component';
import { PaginationComponent } from '@app/shared/pagination/pagination.component';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, NovelCardComponent, PaginationComponent],
  templateUrl: './search.component.html'
})
export class SearchComponent implements OnInit {
  searchQuery = '';
  paginatedResult?: PaginatedResult<Novel>;
  hasSearched = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private novelsService: NovelsService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.searchQuery = params['q'] || '';
      const page = parseInt(params['page'] || '1', 10);

      if (this.searchQuery) {
        this.performSearch(page);
      }
    });
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/search'], {
        queryParams: { q: this.searchQuery, page: 1 }
      });
    }
  }

  performSearch(page: number): void {
    if (this.searchQuery.trim()) {
      this.hasSearched = true;
      this.paginatedResult = this.novelsService.searchNovels(this.searchQuery, page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  onPageChange(page: number): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: this.searchQuery, page },
      queryParamsHandling: 'merge'
    });
  }
}
