import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="bg-gray-800 dark:bg-gray-900 text-white py-8 mt-auto">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- About -->
          <div>
            <h3 class="text-xl font-bold mb-4">NovelReader</h3>
            <p class="text-gray-400">
              Your gateway to endless stories. Read novels online, anytime, anywhere.
            </p>
          </div>

          <!-- Quick Links -->
          <div>
            <h3 class="text-lg font-semibold mb-4">Quick Links</h3>
            <ul class="space-y-2">
              <li>
                <a routerLink="/" class="text-gray-400 hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a routerLink="/novels" class="text-gray-400 hover:text-white transition-colors">Browse Novels</a>
              </li>
              <li>
                <a routerLink="/search" class="text-gray-400 hover:text-white transition-colors">Search</a>
              </li>
            </ul>
          </div>

          <!-- Info -->
          <div>
            <h3 class="text-lg font-semibold mb-4">Information</h3>
            <p class="text-gray-400 text-sm">
              © 2025 NovelReader. All rights reserved.
            </p>
            <p class="text-gray-400 text-sm mt-2">
              Built with Angular & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
