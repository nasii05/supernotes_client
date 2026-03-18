import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { backdropFade, modalContent } from '../../shared/animations';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  animations: [backdropFade, modalContent],
  template: `
    @if (isOpen) {
      <div class="modal-overlay" (click)="onBackdropClick($event)">
        <!-- Backdrop -->
        <div class="modal-backdrop" @backdropFade></div>

        <!-- Content -->
        <div class="modal-content" @modalContent [style.max-width.px]="maxWidth">
          @if (title) {
            <div class="modal-header">
              <h2>{{ title }}</h2>
              <button class="modal-close" (click)="close.emit()">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
          }
          <div class="modal-body">
            <ng-content></ng-content>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      inset: 0;
      z-index: 50;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }

    .modal-backdrop {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
    }

    .modal-content {
      position: relative;
      background: white;
      border-radius: 20px;
      width: 100%;
      max-height: 90vh;
      overflow: hidden;
      box-shadow: 0 32px 64px -16px rgba(0, 0, 0, 0.2);
    }

    :host-context(.dark) .modal-content {
      background: #1e293b;
      box-shadow: 0 32px 64px -16px rgba(0, 0, 0, 0.5);
    }

    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1.25rem 1.5rem;
      border-bottom: 1px solid #f1f5f9;
    }

    :host-context(.dark) .modal-header {
      border-bottom-color: #334155;
    }

    .modal-header h2 {
      font-size: 1.125rem;
      font-weight: 700;
      color: #0f172a;
    }

    :host-context(.dark) .modal-header h2 {
      color: #f1f5f9;
    }

    .modal-close {
      width: 34px;
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      cursor: pointer;
      border-radius: 10px;
      color: #94a3b8;
      transition: all 0.2s ease;
    }

    .modal-close:hover {
      background: #f1f5f9;
      color: #475569;
    }

    :host-context(.dark) .modal-close:hover {
      background: rgba(51, 65, 85, 0.5);
      color: #e2e8f0;
    }

    .modal-close svg {
      width: 18px;
      height: 18px;
    }

    .modal-body {
      padding: 1.5rem;
      overflow-y: auto;
      max-height: calc(90vh - 5rem);
    }
  `]
})
export class ModalComponent {
  @Input() isOpen: boolean = false;
  @Input() title: string = '';
  @Input() maxWidth: number = 500;
  @Output() close = new EventEmitter<void>();

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.close.emit();
    }
  }
}
