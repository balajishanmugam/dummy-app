import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  features = [
    {
      icon: 'security',
      title: 'Secure Authentication',
      description: 'Advanced security features with JWT tokens and encrypted user data.'
    },
    {
      icon: 'dashboard',
      title: 'Interactive Dashboard',
      description: 'Real-time analytics and comprehensive overview of your activities.'
    },
    {
      icon: 'mobile_friendly',
      title: 'Responsive Design',
      description: 'Perfect experience across all devices with Material Design.'
    },
    {
      icon: 'speed',
      title: 'High Performance',
      description: 'Built with Angular 19 for lightning-fast user experience.'
    }
  ];
}
