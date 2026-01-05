import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TorreProxyService {
  private http = inject(HttpClient);

  searchEntities(
    query: string,
    identityType: 'person' | 'organization' = 'person'
  ): Observable<any[]> {
    const url = '/api/entities/_searchStream';
    const body = {
      query: query,
      identityType: identityType,
      limit: 10,
      meta: true,
      excludeContacts: true,
    };
    return this.http.post(url, body, { responseType: 'text' }).pipe(
      map((response: string) => {
        return response
          .split('\n')
          .filter((line) => line.trim() !== '')
          .map((line) => JSON.parse(line));
      })
    );
  }

  searchOpportunities(keyword: string = 'Developer'): Observable<any> {
    const url =
      'https://search.torre.co/opportunities/_search?currency=USD&periodicity=hourly&lang=en&size=10&contextFeature=job_feed';
    const body = {
      and: [{ keywords: { term: keyword, locale: 'en' } }, { status: { code: 'open' } }],
    };
    return this.http.post(url, body);
  }

  getJobDetails(jobId: string): Observable<any> {
    const url = `/api/suite/opportunities/${jobId}`;
    return this.http.get(url);
  }

  getBio(username: string): Observable<any> {
    const url = `/api/genome/bios/${username}`;
    return this.http.get(url);
  }
}
