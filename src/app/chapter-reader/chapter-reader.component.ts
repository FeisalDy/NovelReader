import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Novel } from '@core/models/novel.model';
import { Chapter } from '@core/models/chapter.model';
import { NovelsService } from '@app/novels/novels.service';
import { NovelDetailService } from '@app/novel-detail/novel-detail.service';
import { ChapterNavigationComponent } from '@app/shared/chapter-navigation/chapter-navigation.component';
import { ReaderSettingsComponent, ReaderSettings } from '@app/shared/reader-settings/reader-settings.component';

@Component({
  selector: 'app-chapter-reader',
  standalone: true,
  imports: [CommonModule, RouterLink, ChapterNavigationComponent, ReaderSettingsComponent],
  templateUrl: './chapter-reader.component.html'
})
export class ChapterReaderComponent implements OnInit {
  novel?: Novel;
  chapter?: Chapter;
  notFound = false;
  readerSettings: ReaderSettings = {
    fontSize: 18,
    lineHeight: 1.8,
    darkMode: false
  };

  constructor(
    private route: ActivatedRoute,
    private novelsService: NovelsService,
    private novelDetailService: NovelDetailService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      const chapterNumber = parseInt(params['chapterNumber'], 10);

      this.novel = this.novelsService.getNovelBySlug(slug);
      
      if (!this.novel) {
        this.notFound = true;
        return;
      }

      this.chapter = this.novelDetailService.getChapter(slug, chapterNumber);

      if (!this.chapter) {
        this.notFound = true;
        return;
      }
    });

    // Load saved settings
    const saved = localStorage.getItem('readerSettings');
    if (saved) {
      this.readerSettings = JSON.parse(saved);
    }
  }

  onSettingsChange(settings: ReaderSettings): void {
    this.readerSettings = settings;
  }
}
