import { Routes } from '@angular/router';
import { HomeComponent } from '@app/home/home.component';
import { NovelsComponent } from '@app/novels/novels.component';
import { NovelDetailComponent } from '@app/novel-detail/novel-detail.component';
import { ChapterReaderComponent } from '@app/chapter-reader/chapter-reader.component';
import { SearchComponent } from '@app/search/search.component';
import { GenreComponent } from '@app/genres/genre.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'novels', component: NovelsComponent },
  { path: 'novels/:slug', component: NovelDetailComponent },
  { path: 'novels/:slug/chapters/:chapterNumber', component: ChapterReaderComponent },
  { path: 'search', component: SearchComponent },
  { path: 'genres/:slug', component: GenreComponent },
  { path: '**', redirectTo: '' }
];
