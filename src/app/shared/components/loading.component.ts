import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="loading-container" [class]="containerClass">
      <div class="loading-spinner" [style.width.px]="size" [style.height.px]="size">
        <!-- Outer ring -->
        <svg class="spinner-ring" [attr.width]="size" [attr.height]="size" viewBox="0 0 50 50">
          <circle class="ring-track" cx="25" cy="25" r="20" fill="none" stroke-width="3"/>
          <circle class="ring-progress" cx="25" cy="25" r="20" fill="none" stroke-width="3"
            stroke-dasharray="80 200" stroke-linecap="round"/>
        </svg>
        <!-- Inner glow -->
        <div class="spinner-glow"></div>
      </div>
      @if (text) {
        <p class="loading-text">{{ text }}</p>
      }
    </div>
  `,
  styles: [`
    .loading-container {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
    }

    .loading-spinner {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .spinner-ring {
      animation: rotate 1.5s linear infinite;
    }

    .ring-track {
      stroke: #e2e8f0;
    }

    :host-context(.dark) .ring-track {
      stroke: #334155;
    }

    .ring-progress {
      stroke: url(#spinner-gradient);
      stroke: #6366f1;
      animation: dash 1.5s ease-in-out infinite;
    }

    .spinner-glow {
      position: absolute;
      width: 40%;
      height: 40%;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.25) 0%, transparent 70%);
      animation: pulse 2s ease-in-out infinite;
    }

    .loading-text {
      font-size: 0.875rem;
      font-weight: 500;
      color: #64748b;
    }

    :host-context(.dark) .loading-text {
      color: #94a3b8;
    }

    @keyframes rotate {
      100% { transform: rotate(360deg); }
    }

    @keyframes dash {
      0% { stroke-dasharray: 1, 200; stroke-dashoffset: 0; }
      50% { stroke-dasharray: 80, 200; stroke-dashoffset: -35; }
      100% { stroke-dasharray: 80, 200; stroke-dashoffset: -125; }
    }

    @keyframes pulse {
      0%, 100% { opacity: 0.4; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.3); }
    }
  `]
})
export class LoadingComponent {
  @Input() size: number = 44;
  @Input() text: string = '';
  @Input() containerClass: string = 'py-12';
}
