import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Genre } from '@core/models/genre.model';
import { Novel } from '@core/models/novel.model';
import { PaginatedResult } from '@core/models/pagination.model';
import { GenresService } from './genres.service';
import { NovelsService } from '@app/novels/novels.service';
import { NovelCardComponent } from '@app/shared/novel-card/novel-card.component';
import { PaginationComponent } from '@app/shared/pagination/pagination.component';

@Component({
  selector: 'app-genre',
  standalone: true,
  imports: [CommonModule, NovelCardComponent, PaginationComponent],
  templateUrl: './genre.component.html'
})
export class GenreComponent implements OnInit {
  genre?: Genre;
  paginatedResult?: PaginatedResult<Novel>;
  notFound = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private genresService: GenresService,
    private novelsService: NovelsService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      this.genre = this.genresService.getGenreBySlug(slug);

      if (!this.genre) {
        this.notFound = true;
        return;
      }

      this.route.queryParams.subscribe(queryParams => {
        const page = parseInt(queryParams['page'] || '1', 10);
        this.loadNovels(slug, page);
      });
    });
  }

  loadNovels(genreSlug: string, page: number): void {
    this.paginatedResult = this.novelsService.getNovelsByGenre(genreSlug, page);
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
