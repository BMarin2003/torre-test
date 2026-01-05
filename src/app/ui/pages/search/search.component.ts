import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
  ElementRef,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NetworkService } from '../../../infra/services/network.service';
import { debounceTime, distinctUntilChanged, Subject, switchMap, of, catchError } from 'rxjs';

import { Router, RouterModule } from '@angular/router';
import { SearchEntity } from '../../../domain/models/search-entity.model';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchComponent {
  private networkService = inject(NetworkService);
  private router = inject(Router);
  private elementRef = inject(ElementRef);

  searchQuery = signal('');
  results = signal<SearchEntity[]>([]);
  loading = signal(false);
  showDropdown = signal(false);
  private searchSubject = new Subject<string>();

  constructor() {
    this.searchSubject
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        switchMap((query) => {
          if (!query.trim()) {
            this.loading.set(false);
            return of([]);
          }
          this.loading.set(true);
          this.showDropdown.set(true);
          return this.networkService.searchUnified(query).pipe(
            catchError((err) => {
              console.error('Error searching:', err);
              this.loading.set(false);
              return of([]);
            })
          );
        })
      )
      .subscribe((results) => {
        this.results.set(results);
        this.loading.set(false);
      });
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.showDropdown.set(false);
    }
  }

  onSearchFocus() {
    this.showDropdown.set(true);
  }

  onSearch(query: string) {
    this.searchQuery.set(query);
    this.searchSubject.next(query);
    this.showDropdown.set(true);
  }

  getRoute(item: any): any[] {
    if (item.type === 'person') {
      return ['/user', item.username];
    } else if (item.type === 'organization') {
      const id = item.username || item.id || item.organizationId;
      return ['/organization', id];
    }
    return [];
  }

  openDetails(item: any) {
    const route = this.getRoute(item);
    if (route.length > 0) {
      this.showDropdown.set(false);
      this.router.navigate(route);
    }
  }
}
