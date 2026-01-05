import { Injectable, inject } from '@angular/core';
import { TorreProxyService } from './torre-proxy.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private torreProxy = inject(TorreProxyService);

  getBio(username: string): Observable<any> {
    return this.torreProxy.getBio(username);
  }
}
