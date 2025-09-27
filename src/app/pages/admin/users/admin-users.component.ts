import { Component, OnInit, inject } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { TranslatePipe } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './admin-users.component.html',
  styleUrl: './admin-users.component.css'
})
export class AdminUsersComponent implements OnInit {
  private api = inject(ApiService);

  users: any[] = [];

  ngOnInit(): void {
      this.api.get<{ data: any[] }>('/admin/users').subscribe({
      next: (res) => {
        this.users = res.data;
      },
      error: (err) => {
        console.error('Помилка завантаження користувачів', err);
      }
    });
  }
}
