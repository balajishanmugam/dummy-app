import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    RouterModule
  ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  teamMembers = [
    {
      name: 'John Doe',
      role: 'Lead Developer',
      bio: 'Full-stack developer with 8+ years experience in Angular and modern web technologies.',
      avatar: 'J'
    },
    {
      name: 'Jane Smith',
      role: 'UI/UX Designer',
      bio: 'Creative designer passionate about user experience and beautiful interfaces.',
      avatar: 'J'
    },
    {
      name: 'Mike Johnson',
      role: 'Backend Engineer',
      bio: 'Expert in scalable backend systems and cloud infrastructure.',
      avatar: 'M'
    }
  ];

  stats = [
    { value: '10K+', label: 'Happy Users' },
    { value: '99.9%', label: 'Uptime' },
    { value: '50+', label: 'Features' },
    { value: '24/7', label: 'Support' }
  ];
}
