import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatGridListModule } from '@angular/material/grid-list';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatGridListModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  currentUser = computed(() => this.authService.currentUser());
  
  stats = [
    { title: 'Total Users', value: '1,234', icon: 'people', color: '#3f51b5' },
    { title: 'Active Projects', value: '56', icon: 'work', color: '#4caf50' },
    { title: 'Revenue', value: '$12,345', icon: 'attach_money', color: '#ff9800' },
    { title: 'Messages', value: '89', icon: 'message', color: '#e91e63' }
  ];

  recentActivities = [
    { action: 'User registered', time: '2 minutes ago', icon: 'person_add' },
    { action: 'New project created', time: '15 minutes ago', icon: 'add_circle' },
    { action: 'Payment received', time: '1 hour ago', icon: 'payment' },
    { action: 'Report generated', time: '2 hours ago', icon: 'description' },
    { action: 'System backup completed', time: '3 hours ago', icon: 'backup' }
  ];

  constructor(private authService: AuthService) {}

  getGreeting(): string {
    const user = this.currentUser();
    const hour = new Date().getHours();
    let greeting = 'Good morning';
    
    if (hour >= 12 && hour < 18) {
      greeting = 'Good afternoon';
    } else if (hour >= 18) {
      greeting = 'Good evening';
    }
    
    return user ? `${greeting}, ${user.firstName}!` : `${greeting}!`;
  }
}
