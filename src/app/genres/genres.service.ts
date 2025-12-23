import { Injectable } from '@angular/core';
import { Genre } from '@core/models/genre.model';
import { GENRES } from '@core/data/genres.mock';

@Injectable({
  providedIn: 'root'
})
export class GenresService {
  getAllGenres(): Genre[] {
    return GENRES;
  }

  getGenreBySlug(slug: string): Genre | undefined {
    return GENRES.find(genre => genre.slug === slug);
  }
}
