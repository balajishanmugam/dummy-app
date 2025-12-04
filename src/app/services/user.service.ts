import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { User } from '../models/user.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private authService: AuthService) { }

  updateProfile(userData: Partial<User>): Observable<User> {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      throw new Error('User not authenticated');
    }

    const updatedUser = {
      ...currentUser,
      ...userData,
      updatedAt: new Date()
    };

    return of(updatedUser).pipe(
      delay(1000), // Simulate API call
      tap(user => {
        localStorage.setItem('currentUser', JSON.stringify(user));
        // Update the auth service state
        this.authService['currentUserSubject'].next(user);
        this.authService.currentUser.set(user);
      })
    );
  }

  uploadProfileImage(file: File): Observable<string> {
    // Simulate file upload and return URL
    const mockImageUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`;
    
    return of(mockImageUrl).pipe(
      delay(2000) // Simulate upload delay
    );
  }

  deleteAccount(): Observable<void> {
    return of(void 0).pipe(
      delay(1000),
      tap(() => {
        this.authService.logout();
      })
    );
  }

  changePassword(currentPassword: string, newPassword: string): Observable<void> {
    // Simulate password change
    return of(void 0).pipe(
      delay(1000)
    );
  }
}
