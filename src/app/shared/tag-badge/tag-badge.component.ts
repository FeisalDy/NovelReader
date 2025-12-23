import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tag-badge',
  standalone: true,
  imports: [],
  template: `
    <span class="inline-block px-3 py-1 text-sm font-medium rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors">
      {{ tag }}
    </span>
  `
})
export class TagBadgeComponent {
  @Input() tag!: string;
}
