import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { fadeInUp, fadeIn, scaleIn } from '../../shared/animations';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  animations: [fadeInUp, fadeIn, scaleIn],
  template: `
    <div class="auth-page">
      <!-- Subtle animated mesh gradient background -->
      <div class="mesh-bg">
        <div class="mesh-orb orb-1"></div>
        <div class="mesh-orb orb-2"></div>
        <div class="mesh-orb orb-3"></div>
      </div>

      <div class="auth-container" @fadeInUp>
        <!-- Brand -->
        <div class="brand" @scaleIn>
          <div class="logo">
            <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
            </svg>
          </div>
          <h1>Welcome back</h1>
          <p class="subtitle">Sign in to continue to your notes</p>
        </div>

        <!-- Form Card -->
        <div class="card">
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            <!-- Email -->
            <div class="field">
              <label for="email">Email</label>
              <div class="input-wrap">
                <svg class="field-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                <input
                  id="email"
                  type="email"
                  formControlName="email"
                  placeholder="you&#64;example.com"
                  autocomplete="email"
                />
              </div>
              @if (loginForm.get('email')?.invalid && loginForm.get('email')?.touched) {
                <p class="field-error" @fadeIn>Please enter a valid email address</p>
              }
            </div>

            <!-- Password -->
            <div class="field">
              <label for="password">Password</label>
              <div class="input-wrap">
                <svg class="field-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                </svg>
                <input
                  id="password"
                  [type]="showPassword ? 'text' : 'password'"
                  formControlName="password"
                  placeholder="Enter your password"
                  autocomplete="current-password"
                />
                <button type="button" class="toggle-pw" (click)="showPassword = !showPassword" tabindex="-1">
                  @if (showPassword) {
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/></svg>
                  } @else {
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                  }
                </button>
              </div>
              @if (loginForm.get('password')?.invalid && loginForm.get('password')?.touched) {
                <p class="field-error" @fadeIn>Password is required</p>
              }
            </div>

            <!-- Error -->
            @if (authService.errorMessage()) {
              <div class="error-banner" @fadeIn>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <span>{{ authService.errorMessage() }}</span>
              </div>
            }

            <!-- Submit -->
            <button type="submit" class="btn-submit" [disabled]="loginForm.invalid || authService.loading()" [class.loading]="authService.loading()">
              @if (authService.loading()) {
                <div class="btn-spinner"></div>
                <span>Signing in...</span>
              } @else {
                <span>Sign In</span>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              }
            </button>
          </form>

          <div class="divider">
            <span>or</span>
          </div>

          <p class="alt-link">
            Don't have an account?
            <a routerLink="/auth/register">Create one</a>
          </p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* ——— Page Layout ——— */
    .auth-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
      position: relative;
      overflow: hidden;
      background: linear-gradient(168deg, #0c0a1d 0%, #1e1b4b 40%, #312e81 70%, #1e1b4b 100%);
    }

    /* ——— Animated Mesh Background ——— */
    .mesh-bg {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
    }

    .mesh-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
    }

    .orb-1 {
      width: 500px;
      height: 500px;
      top: -15%;
      right: -10%;
      background: rgba(99, 102, 241, 0.2);
      animation: float1 18s ease-in-out infinite;
    }

    .orb-2 {
      width: 400px;
      height: 400px;
      bottom: -10%;
      left: -10%;
      background: rgba(139, 92, 246, 0.15);
      animation: float2 22s ease-in-out infinite;
    }

    .orb-3 {
      width: 300px;
      height: 300px;
      top: 40%;
      left: 40%;
      background: rgba(168, 85, 247, 0.1);
      animation: float3 15s ease-in-out infinite;
    }

    @keyframes float1 {
      0%, 100% { transform: translate(0, 0) rotate(0); }
      33% { transform: translate(-40px, 30px) rotate(5deg); }
      66% { transform: translate(30px, -20px) rotate(-3deg); }
    }

    @keyframes float2 {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(50px, -40px); }
    }

    @keyframes float3 {
      0%, 100% { transform: translate(0, 0) scale(1); }
      50% { transform: translate(-30px, 20px) scale(1.15); }
    }

    /* ——— Container ——— */
    .auth-container {
      position: relative;
      width: 100%;
      max-width: 400px;
      z-index: 10;
    }

    /* ——— Brand ——— */
    .brand {
      text-align: center;
      margin-bottom: 2rem;
    }

    .logo {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      border-radius: 16px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      color: white;
      margin-bottom: 1.25rem;
      box-shadow: 0 8px 32px rgba(99, 102, 241, 0.4);
    }

    .brand h1 {
      font-size: 1.75rem;
      font-weight: 700;
      color: white;
      letter-spacing: -0.02em;
      margin-bottom: 0.375rem;
    }

    .subtitle {
      color: #94a3b8;
      font-size: 0.9375rem;
    }

    /* ——— Card ——— */
    .card {
      background: rgba(15, 23, 42, 0.55);
      backdrop-filter: blur(24px) saturate(1.4);
      -webkit-backdrop-filter: blur(24px) saturate(1.4);
      border: 1px solid rgba(148, 163, 184, 0.1);
      border-radius: 20px;
      padding: 2rem;
      box-shadow: 0 32px 64px -16px rgba(0, 0, 0, 0.5),
                  inset 0 1px 0 rgba(255, 255, 255, 0.05);
    }

    /* ——— Form Fields ——— */
    .field {
      margin-bottom: 1.25rem;
    }

    .field label {
      display: block;
      font-size: 0.8125rem;
      font-weight: 600;
      color: #cbd5e1;
      margin-bottom: 0.5rem;
      letter-spacing: 0.02em;
      text-transform: uppercase;
    }

    .input-wrap {
      position: relative;
      display: flex;
      align-items: center;
    }

    .field-icon {
      position: absolute;
      left: 14px;
      width: 18px;
      height: 18px;
      color: #64748b;
      pointer-events: none;
      transition: color 0.2s ease;
    }

    .input-wrap input {
      width: 100%;
      padding: 0.8125rem 2.75rem 0.8125rem 2.75rem;
      background: rgba(15, 23, 42, 0.5);
      border: 1.5px solid rgba(100, 116, 139, 0.25);
      border-radius: 12px;
      color: #f1f5f9;
      font-size: 0.9375rem;
      font-family: inherit;
      transition: all 0.25s cubic-bezier(0.35, 0, 0.25, 1);
    }

    .input-wrap input::placeholder {
      color: #475569;
    }

    .input-wrap input:focus {
      outline: none;
      border-color: #6366f1;
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
      background: rgba(15, 23, 42, 0.7);
    }

    .input-wrap input:focus ~ .field-icon,
    .input-wrap input:focus + .field-icon  {
      color: #818cf8;
    }

    .toggle-pw {
      position: absolute;
      right: 10px;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      cursor: pointer;
      color: #64748b;
      border-radius: 8px;
      transition: all 0.2s ease;
    }

    .toggle-pw:hover {
      color: #e2e8f0;
      background: rgba(99, 102, 241, 0.1);
    }

    .toggle-pw svg {
      width: 18px;
      height: 18px;
    }

    .field-error {
      color: #fb7185;
      font-size: 0.8125rem;
      margin-top: 0.375rem;
      font-weight: 500;
    }

    /* ——— Error Banner ——— */
    .error-banner {
      display: flex;
      align-items: center;
      gap: 0.625rem;
      padding: 0.875rem 1rem;
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.2);
      border-radius: 12px;
      color: #fca5a5;
      font-size: 0.875rem;
      margin-bottom: 1.25rem;
    }

    .error-banner svg {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      color: #f87171;
    }

    /* ——— Submit Button ——— */
    .btn-submit {
      width: 100%;
      padding: 0.875rem 1.5rem;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      border: none;
      border-radius: 12px;
      color: white;
      font-size: 0.9375rem;
      font-weight: 600;
      font-family: inherit;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
      box-shadow: 0 8px 24px -4px rgba(99, 102, 241, 0.35);
      position: relative;
      overflow: hidden;
    }

    .btn-submit::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .btn-submit:hover:not(:disabled)::before {
      opacity: 1;
    }

    .btn-submit:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 32px -4px rgba(99, 102, 241, 0.45);
    }

    .btn-submit:active:not(:disabled) {
      transform: translateY(0);
    }

    .btn-submit:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .btn-submit svg {
      width: 18px;
      height: 18px;
      transition: transform 0.3s var(--ease-spring, cubic-bezier(0.22, 1, 0.36, 1));
    }

    .btn-submit:hover:not(:disabled) svg {
      transform: translateX(3px);
    }

    .btn-spinner {
      width: 18px;
      height: 18px;
      border: 2px solid rgba(255, 255, 255, 0.25);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    /* ——— Divider ——— */
    .divider {
      display: flex;
      align-items: center;
      margin: 1.5rem 0;
      gap: 1rem;
    }

    .divider::before,
    .divider::after {
      content: '';
      flex: 1;
      height: 1px;
      background: rgba(148, 163, 184, 0.12);
    }

    .divider span {
      color: #64748b;
      font-size: 0.8125rem;
      font-weight: 500;
    }

    /* ——— Alt Link ——— */
    .alt-link {
      text-align: center;
      color: #94a3b8;
      font-size: 0.875rem;
    }

    .alt-link a {
      color: #818cf8;
      font-weight: 600;
      text-decoration: none;
      margin-left: 0.25rem;
      transition: color 0.2s ease;
    }

    .alt-link a:hover {
      color: #a5b4fc;
    }

    /* ——— Mobile tweaks ——— */
    @media (max-width: 480px) {
      .card {
        padding: 1.5rem;
        border-radius: 16px;
      }

      .brand h1 {
        font-size: 1.5rem;
      }
    }
  `]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  authService = inject(AuthService);
  private toastService = inject(ToastService);

  showPassword = false;

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.authService.clearError();
      this.authService.login(this.loginForm.value).subscribe({
        next: () => {
          this.toastService.success('Welcome back!');
        },
        error: () => {
          // Error is handled by the service
        }
      });
    }
  }
}
