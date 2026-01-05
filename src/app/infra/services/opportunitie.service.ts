import { Injectable, inject } from '@angular/core';
import { TorreProxyService } from './torre-proxy.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OpportunitieService {
  private torreProxy = inject(TorreProxyService);

  searchOpportunities(query: string): Observable<any[]> {
    return this.torreProxy.searchOpportunities(query);
  }

  getJobDetails(jobId: string): Observable<any> {
    return this.torreProxy.getJobDetails(jobId);
  }
}
