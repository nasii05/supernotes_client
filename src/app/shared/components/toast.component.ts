import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, Toast } from '../../core/services/toast.service';
import { slideInRight } from '../../shared/animations';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  animations: [slideInRight],
  template: `
    <div class="toast-container">
      @for (toast of toastService.allToasts(); track toast.id) {
        <div class="toast" [class]="'toast--' + toast.type" @slideInRight>
          <div class="toast-icon">{{ getIcon(toast.type) }}</div>
          <p class="toast-message">{{ toast.message }}</p>
          <button class="toast-dismiss" (click)="toastService.dismiss(toast.id)">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
          <!-- Progress bar -->
          <div class="toast-progress" [class]="'progress--' + toast.type"></div>
        </div>
      }
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      top: 1rem;
      right: 1rem;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 0.625rem;
      max-width: 400px;
    }

    .toast {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.875rem 1rem;
      border-radius: 14px;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      min-width: 300px;
      position: relative;
      overflow: hidden;
      box-shadow: 0 12px 32px -4px rgba(0, 0, 0, 0.15);
    }

    .toast--success {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.95), rgba(5, 150, 105, 0.95));
      color: white;
    }

    .toast--error {
      background: linear-gradient(135deg, rgba(239, 68, 68, 0.95), rgba(220, 38, 38, 0.95));
      color: white;
    }

    .toast--info {
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.95), rgba(37, 99, 235, 0.95));
      color: white;
    }

    .toast--warning {
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.95), rgba(217, 119, 6, 0.95));
      color: white;
    }

    .toast-icon {
      font-size: 1.125rem;
      flex-shrink: 0;
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 8px;
    }

    .toast-message {
      flex: 1;
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.4;
    }

    .toast-dismiss {
      flex-shrink: 0;
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.1);
      border: none;
      border-radius: 8px;
      cursor: pointer;
      color: white;
      transition: background 0.15s ease;
    }

    .toast-dismiss:hover {
      background: rgba(255, 255, 255, 0.25);
    }

    .toast-dismiss svg {
      width: 14px;
      height: 14px;
    }

    /* Progress bar */
    .toast-progress {
      position: absolute;
      bottom: 0;
      left: 0;
      height: 3px;
      border-radius: 0 0 14px 14px;
      animation: progress-shrink 4s linear forwards;
    }

    .progress--success { background: rgba(255, 255, 255, 0.4); }
    .progress--error { background: rgba(255, 255, 255, 0.4); animation-duration: 5s; }
    .progress--info { background: rgba(255, 255, 255, 0.4); }
    .progress--warning { background: rgba(255, 255, 255, 0.4); }

    @keyframes progress-shrink {
      from { width: 100%; }
      to { width: 0%; }
    }

    @media (max-width: 480px) {
      .toast-container {
        right: 0.5rem;
        left: 0.5rem;
        max-width: none;
      }

      .toast {
        min-width: auto;
      }
    }
  `]
})
export class ToastComponent {
  toastService = inject(ToastService);

  getIcon(type: string): string {
    const icons: Record<string, string> = {
      success: '✓',
      error: '!',
      info: 'i',
      warning: '⚠'
    };
    return icons[type] || 'i';
  }
}
