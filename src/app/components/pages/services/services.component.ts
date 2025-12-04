import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-services',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    RouterModule
  ],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  services = [
    {
      id: 1,
      title: 'Web Development',
      description: 'Custom web applications built with modern frameworks like Angular, React, and Vue.js.',
      icon: 'web',
      features: ['Responsive Design', 'Progressive Web Apps', 'Single Page Applications'],
      price: 'Starting at $2,999'
    },
    {
      id: 2,
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications for iOS and Android.',
      icon: 'phone_android',
      features: ['Native iOS/Android', 'React Native', 'Flutter'],
      price: 'Starting at $4,999'
    },
    {
      id: 3,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment solutions for your applications.',
      icon: 'cloud',
      features: ['AWS/Azure/GCP', 'DevOps', 'Microservices'],
      price: 'Starting at $1,999'
    },
    {
      id: 4,
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive user interfaces that enhance user experience.',
      icon: 'design_services',
      features: ['User Research', 'Wireframing', 'Prototyping'],
      price: 'Starting at $1,499'
    },
    {
      id: 5,
      title: 'E-commerce Solutions',
      description: 'Complete e-commerce platforms with payment integration and inventory management.',
      icon: 'shopping_cart',
      features: ['Payment Gateway', 'Inventory System', 'Analytics'],
      price: 'Starting at $3,999'
    },
    {
      id: 6,
      title: 'Consulting Services',
      description: 'Technical consulting and architecture design for complex software projects.',
      icon: 'engineering',
      features: ['Architecture Review', 'Performance Optimization', 'Code Audit'],
      price: 'Starting at $199/hour'
    }
  ];

  packages = [
    {
      name: 'Starter Package',
      description: 'Perfect for small businesses and startups',
      price: '$2,999',
      features: [
        'Responsive Website',
        'Basic SEO Setup',
        'Contact Forms',
        '3 Months Support',
        'Social Media Integration'
      ],
      popular: false
    },
    {
      name: 'Professional Package',
      description: 'Ideal for growing businesses',
      price: '$5,999',
      features: [
        'Custom Web Application',
        'User Authentication',
        'Admin Dashboard',
        'API Integration',
        '6 Months Support',
        'Performance Optimization'
      ],
      popular: true
    },
    {
      name: 'Enterprise Package',
      description: 'Complete solution for large organizations',
      price: '$12,999',
      features: [
        'Full-Stack Application',
        'Cloud Infrastructure',
        'Advanced Security',
        'Analytics & Reporting',
        '12 Months Support',
        'Dedicated Project Manager'
      ],
      popular: false
    }
  ];
}
