import { Component, inject, OnInit } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { TranslatePipe } from '@ngx-translate/core';

interface UserProfile {
  id: number;
  phone: string;
  firstName: string;
  lastName: string;
  status: string;
  isVerified: boolean;
  roles: string[];
}

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [TranslatePipe],   
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  private api = inject(ApiService);

  user: UserProfile | null = null;
  loading = true;
  error: string | null = null;

  ngOnInit(): void {
    this.api.get<ApiResponse<UserProfile>>('/user/me').subscribe({
      next: (res) => {
        this.user = res.data;
        this.loading = false;
      },
      error: () => {
        this.error = 'dashboard.error';
        this.loading = false;
      }
    });
  }
}
