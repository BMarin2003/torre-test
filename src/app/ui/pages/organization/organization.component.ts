import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../../../infra/services/user.service';
import { switchMap, tap, catchError, of } from 'rxjs';

@Component({
  selector: 'app-organization',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './organization.component.html',
  styleUrls: ['./organization.component.css'],
})
export class OrganizationComponent {
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);

  organization = signal<any>(null);
  loading = signal(true);

  constructor() {
    this.route.params
      .pipe(
        switchMap((params) =>
          this.userService.getBio(params['id']).pipe(
            catchError((err) => {
              console.error('Error fetching org bio:', err);
              return of(null);
            })
          )
        ),
        tap(() => this.loading.set(false))
      )
      .subscribe({
        next: (data) => {
          if (data && data.person) {
            this.organization.set(data.person);
          } else {
            this.organization.set(data);
          }
        },
        error: (err) => {
          console.error(err);
          this.loading.set(false);
        },
      });
  }
}
