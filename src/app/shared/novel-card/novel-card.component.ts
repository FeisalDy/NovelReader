import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Novel } from '@core/models/novel.model';

@Component({
  selector: 'app-novel-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <a [routerLink]="['/novels', novel.slug]">
        <div class="relative h-64 overflow-hidden">
          <img 
            [src]="novel.coverImage" 
            [alt]="novel.title"
            class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
          <div class="absolute top-2 right-2">
            <span 
              class="px-2 py-1 text-xs font-semibold rounded"
              [ngClass]="novel.status === 'Completed' ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'"
            >
              {{ novel.status }}
            </span>
          </div>
        </div>
        <div class="p-4">
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">
            {{ novel.title }}
          </h3>
          
          <div class="flex flex-wrap gap-2 mb-3">
            <span 
              *ngFor="let tag of novel.tags.slice(0, 3)"
              class="px-2 py-1 text-xs bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
            >
              {{ tag }}
            </span>
          </div>
          
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-3">
            {{ novel.synopsis }}
          </p>
          
          <div class="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
            <span>{{ novel.wordCount.toLocaleString() }} words</span>
            <span>{{ novel.totalChapters }} chapters</span>
          </div>
        </div>
      </a>
    </div>
  `,
  styles: [`
    .line-clamp-1 {
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    
    .line-clamp-3 {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `]
})
export class NovelCardComponent {
  @Input() novel!: Novel;
}
