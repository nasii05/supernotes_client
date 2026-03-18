import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, AuthResponse, LoginPayload, RegisterPayload } from '../models/user.model';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly apiUrl = `${environment.apiUrl}/auth`;

    // Signals for reactive state management
    private currentUser = signal<User | null>(null);
    private isLoading = signal<boolean>(false);
    private error = signal<string | null>(null);

    // Public computed signals
    readonly user = this.currentUser.asReadonly();
    readonly loading = this.isLoading.asReadonly();
    readonly errorMessage = this.error.asReadonly();
    readonly isAuthenticated = computed(() => !!this.currentUser());
    readonly userName = computed(() => this.currentUser()?.name || '');

    constructor(
        private http: HttpClient,
        private router: Router
    ) {
        this.loadUserFromStorage();
    }

    private loadUserFromStorage(): void {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            try {
                const user = JSON.parse(userStr);
                this.currentUser.set(user);
            } catch {
                localStorage.removeItem('user');
            }
        }
    }

    register(payload: RegisterPayload): Observable<AuthResponse> {
        this.isLoading.set(true);
        this.error.set(null);

        return this.http.post<AuthResponse>(`${this.apiUrl}/register`, payload).pipe(
            tap((response) => {
                this.handleAuthSuccess(response);
            }),
            catchError((err) => {
                this.isLoading.set(false);
                const message = err.error?.message || 'Registration failed. Please try again.';
                this.error.set(message);
                return throwError(() => new Error(message));
            })
        );
    }

    login(payload: LoginPayload): Observable<AuthResponse> {
        this.isLoading.set(true);
        this.error.set(null);

        return this.http.post<AuthResponse>(`${this.apiUrl}/login`, payload).pipe(
            tap((response) => {
                this.handleAuthSuccess(response);
            }),
            catchError((err) => {
                this.isLoading.set(false);
                const message = err.error?.message || 'Login failed. Please check your credentials.';
                this.error.set(message);
                return throwError(() => new Error(message));
            })
        );
    }

    logout(): void {
        localStorage.removeItem('user');
        this.currentUser.set(null);
        this.router.navigate(['/auth/login']);
    }

    getToken(): string | null {
        return this.currentUser()?.token || null;
    }

    clearError(): void {
        this.error.set(null);
    }

    private handleAuthSuccess(response: AuthResponse): void {
        const user: User = {
            _id: response._id,
            name: response.name,
            email: response.email,
            token: response.token
        };
        localStorage.setItem('user', JSON.stringify(user));
        this.currentUser.set(user);
        this.isLoading.set(false);
        this.router.navigate(['/notes']);
    }
}
