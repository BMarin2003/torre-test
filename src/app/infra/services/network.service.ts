import { Injectable, inject } from '@angular/core';
import { TorreProxyService } from './torre-proxy.service';
import { Observable, forkJoin, map } from 'rxjs';
import { SearchEntity } from '../../domain/models/search-entity.model';

@Injectable({
  providedIn: 'root',
})
export class NetworkService {
  private torreProxy = inject(TorreProxyService);

  searchPeople(query: string): Observable<SearchEntity[]> {
    return this.torreProxy
      .searchEntities(query, 'person')
      .pipe(map((results) => results.map((r) => ({ ...r, type: 'person' } as SearchEntity))));
  }

  searchOrganizations(query: string): Observable<SearchEntity[]> {
    return this.torreProxy
      .searchEntities(query, 'organization')
      .pipe(map((results) => results.map((r) => ({ ...r, type: 'organization' } as SearchEntity))));
  }

  searchUnified(query: string): Observable<SearchEntity[]> {
    return forkJoin([this.searchPeople(query), this.searchOrganizations(query)]).pipe(
      map(([people, orgs]) => [...people, ...orgs])
    );
  }
}
