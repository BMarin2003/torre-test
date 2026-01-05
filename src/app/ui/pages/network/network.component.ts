import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchComponent } from '../search/search.component';

@Component({
  selector: 'app-network-page',
  standalone: true,
  imports: [CommonModule, SearchComponent],
  template: `
    <div class="network-page">
      <app-search></app-search>
    </div>
  `,
  styles: [
    `
      .network-page {
        height: 100%;
        overflow: hidden;
      }
    `,
  ],
})
export class NetworkPageComponent {}
