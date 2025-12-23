import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-chapter-navigation',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="flex items-center justify-between py-6 border-t border-gray-200 dark:border-gray-700">
      <a
        *ngIf="hasPrevious"
        [routerLink]="['/novels', novelSlug, 'chapters', currentChapter - 1]"
        class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
        <span>Previous</span>
      </a>
      <div *ngIf="!hasPrevious" class="w-24"></div>
      
      <div class="text-center text-sm text-gray-600 dark:text-gray-400">
        Chapter {{ currentChapter }} of {{ totalChapters }}
      </div>
      
      <a
        *ngIf="hasNext"
        [routerLink]="['/novels', novelSlug, 'chapters', currentChapter + 1]"
        class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        <span>Next</span>
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
      </a>
      <div *ngIf="!hasNext" class="w-24"></div>
    </div>
  `
})
export class ChapterNavigationComponent {
  @Input() novelSlug!: string;
  @Input() currentChapter!: number;
  @Input() totalChapters!: number;

  get hasPrevious(): boolean {
    return this.currentChapter > 1;
  }

  get hasNext(): boolean {
    return this.currentChapter < this.totalChapters;
  }
}
