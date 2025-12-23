import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Novel } from '@core/models/novel.model';
import { PaginatedResult } from '@core/models/pagination.model';
import { NovelsService } from './novels.service';
import { NovelCardComponent } from '@app/shared/novel-card/novel-card.component';
import { PaginationComponent } from '@app/shared/pagination/pagination.component';

@Component({
  selector: 'app-novels',
  standalone: true,
  imports: [CommonModule, NovelCardComponent, PaginationComponent],
  templateUrl: './novels.component.html'
})
export class NovelsComponent implements OnInit {
  paginatedResult?: PaginatedResult<Novel>;

  constructor(
    private novelsService: NovelsService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const page = parseInt(params['page'] || '1', 10);
      this.loadNovels(page);
    });
  }

  loadNovels(page: number): void {
    this.paginatedResult = this.novelsService.getNovels(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onPageChange(page: number): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page },
      queryParamsHandling: 'merge'
    });
  }
}
