import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Genre } from '@core/models/genre.model';
import { GenresService } from '@app/genres/genres.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header class="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <nav class="container mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <!-- Logo -->
          <a routerLink="/" class="text-2xl font-bold text-blue-600 dark:text-blue-400">
            NovelReader
          </a>

          <!-- Mobile Menu Button -->
          <button
            (click)="toggleMobileMenu()"
            class="md:hidden text-gray-700 dark:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center gap-6">
            <a
              routerLink="/"
              routerLinkActive="text-blue-600 dark:text-blue-400"
              [routerLinkActiveOptions]="{ exact: true }"
              class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
            >
              Home
            </a>
            <a
              routerLink="/novels"
              routerLinkActive="text-blue-600 dark:text-blue-400"
              class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
            >
              Browse
            </a>

            <!-- Genres Dropdown -->
            <div class="relative" (mouseenter)="showGenresDropdown = true" (mouseleave)="showGenresDropdown = false">
              <button class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors flex items-center gap-1">
                Genres
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              
              <div
                *ngIf="showGenresDropdown"
                class="absolute top-full left-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-2 border border-gray-200 dark:border-gray-700"
              >
                <a
                  *ngFor="let genre of genres"
                  [routerLink]="['/genres', genre.slug]"
                  class="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  {{ genre.name }}
                </a>
              </div>
            </div>

            <a
              routerLink="/search"
              routerLinkActive="text-blue-600 dark:text-blue-400"
              class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
            >
              Search
            </a>
          </div>
        </div>

        <!-- Mobile Navigation -->
        <div *ngIf="mobileMenuOpen" class="md:hidden mt-4 pb-4 border-t border-gray-200 dark:border-gray-700 pt-4">
          <div class="flex flex-col gap-4">
            <a
              routerLink="/"
              (click)="toggleMobileMenu()"
              routerLinkActive="text-blue-600 dark:text-blue-400"
              [routerLinkActiveOptions]="{ exact: true }"
              class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
            >
              Home
            </a>
            <a
              routerLink="/novels"
              (click)="toggleMobileMenu()"
              routerLinkActive="text-blue-600 dark:text-blue-400"
              class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
            >
              Browse
            </a>
            
            <div>
              <button
                (click)="showMobileGenres = !showMobileGenres"
                class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors flex items-center gap-1"
              >
                Genres
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              
              <div *ngIf="showMobileGenres" class="ml-4 mt-2 space-y-2">
                <a
                  *ngFor="let genre of genres"
                  [routerLink]="['/genres', genre.slug]"
                  (click)="toggleMobileMenu()"
                  class="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {{ genre.name }}
                </a>
              </div>
            </div>

            <a
              routerLink="/search"
              (click)="toggleMobileMenu()"
              routerLinkActive="text-blue-600 dark:text-blue-400"
              class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
            >
              Search
            </a>
          </div>
        </div>
      </nav>
    </header>
  `
})
export class HeaderComponent implements OnInit {
  genres: Genre[] = [];
  showGenresDropdown = false;
  mobileMenuOpen = false;
  showMobileGenres = false;

  constructor(private genresService: GenresService) {}

  ngOnInit(): void {
    this.genres = this.genresService.getAllGenres();
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
}
