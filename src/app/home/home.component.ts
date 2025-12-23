import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Novel } from '@core/models/novel.model';
import { HomeService } from './home.service';
import { NovelCardComponent } from '@app/shared/novel-card/novel-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, NovelCardComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  featuredNovel?: Novel;
  latestNovels: Novel[] = [];
  popularNovels: Novel[] = [];

  constructor(private homeService: HomeService) {}

  ngOnInit(): void {
    this.featuredNovel = this.homeService.getFeaturedNovel();
    this.latestNovels = this.homeService.getLatestNovels(6);
    this.popularNovels = this.homeService.getPopularNovels(6);
  }
}
