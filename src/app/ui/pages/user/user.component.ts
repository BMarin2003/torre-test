import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../../../infra/services/user.service';
import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css'],
})
export class UserComponent {
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);

  user = signal<any>(null);
  loading = signal(true);

  constructor() {
    this.route.params
      .pipe(
        switchMap((params) => this.userService.getBio(params['username'])),
        tap(() => this.loading.set(false))
      )
      .subscribe({
        next: (data) => this.user.set(data),
        error: (err) => {
          console.error(err);
          this.loading.set(false);
        },
      });
  }
}
