import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
    id: number;
    message: string;
    type: ToastType;
}

@Injectable({
    providedIn: 'root'
})
export class ToastService {
    private toasts = signal<Toast[]>([]);
    private counter = 0;

    readonly allToasts = this.toasts.asReadonly();

    show(message: string, type: ToastType = 'info', duration = 4000): void {
        const id = ++this.counter;
        const toast: Toast = { id, message, type };

        this.toasts.update((current) => [...current, toast]);

        setTimeout(() => {
            this.dismiss(id);
        }, duration);
    }

    success(message: string): void {
        this.show(message, 'success');
    }

    error(message: string): void {
        this.show(message, 'error', 5000);
    }

    info(message: string): void {
        this.show(message, 'info');
    }

    warning(message: string): void {
        this.show(message, 'warning');
    }

    dismiss(id: number): void {
        this.toasts.update((current) => current.filter((t) => t.id !== id));
    }
}
