import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ReaderSettings {
  fontSize: number;
  lineHeight: number;
  darkMode: boolean;
}

@Component({
  selector: 'app-reader-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 mb-6">
      <h3 class="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Reading Settings</h3>
      
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Font Size: {{ settings.fontSize }}px
          </label>
          <input
            type="range"
            min="14"
            max="24"
            step="2"
            [(ngModel)]="settings.fontSize"
            (change)="onSettingsChange()"
            class="w-full"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Line Height: {{ settings.lineHeight }}
          </label>
          <input
            type="range"
            min="1.5"
            max="2.5"
            step="0.1"
            [(ngModel)]="settings.lineHeight"
            (change)="onSettingsChange()"
            class="w-full"
          />
        </div>
        
        <div class="flex items-center justify-between">
          <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
            Dark Mode
          </label>
          <button
            (click)="toggleDarkMode()"
            class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
            [class.bg-blue-600]="settings.darkMode"
            [class.bg-gray-200]="!settings.darkMode"
          >
            <span
              class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
              [class.translate-x-6]="settings.darkMode"
              [class.translate-x-1]="!settings.darkMode"
            ></span>
          </button>
        </div>
      </div>
    </div>
  `
})
export class ReaderSettingsComponent {
  @Output() settingsChange = new EventEmitter<ReaderSettings>();

  settings: ReaderSettings = {
    fontSize: 18,
    lineHeight: 1.8,
    darkMode: false
  };

  ngOnInit(): void {
    // Load settings from localStorage
    const saved = localStorage.getItem('readerSettings');
    if (saved) {
      this.settings = JSON.parse(saved);
      this.applyDarkMode();
    }
  }

  onSettingsChange(): void {
    this.saveSettings();
    this.settingsChange.emit(this.settings);
  }

  toggleDarkMode(): void {
    this.settings.darkMode = !this.settings.darkMode;
    this.applyDarkMode();
    this.onSettingsChange();
  }

  private applyDarkMode(): void {
    if (this.settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  private saveSettings(): void {
    localStorage.setItem('readerSettings', JSON.stringify(this.settings));
  }
}
