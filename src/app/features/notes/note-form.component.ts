import { Component, Input, Output, EventEmitter, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Note } from '../../core/models/note.model';
import { fadeInUp } from '../../shared/animations';

@Component({
  selector: 'app-note-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  animations: [fadeInUp],
  template: `
    <form [formGroup]="noteForm" (ngSubmit)="onSubmit()" class="note-form" @fadeInUp>
      <!-- Title -->
      <div class="form-field">
        <label for="note-title">Title</label>
        <input
          id="note-title"
          type="text"
          formControlName="title"
          placeholder="Give your note a title"
        />
        @if (noteForm.get('title')?.invalid && noteForm.get('title')?.touched) {
          <p class="field-error">Title is required</p>
        }
      </div>

      <!-- Content -->
      <div class="form-field">
        <label for="note-content">Content</label>
        <textarea
          id="note-content"
          formControlName="content"
          rows="7"
          placeholder="What's on your mind?"
        ></textarea>
        @if (noteForm.get('content')?.invalid && noteForm.get('content')?.touched) {
          <p class="field-error">Content is required</p>
        }
      </div>

      <!-- Actions -->
      <div class="form-actions">
        <button type="button" class="btn-cancel" (click)="cancel.emit()">Cancel</button>
        <button type="submit" class="btn-save" [disabled]="noteForm.invalid">
          {{ note ? 'Update Note' : 'Create Note' }}
        </button>
      </div>
    </form>
  `,
  styles: [`
    .note-form {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .form-field {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-field label {
      font-size: 0.8125rem;
      font-weight: 600;
      color: #475569;
      text-transform: uppercase;
      letter-spacing: 0.02em;
    }

    :host-context(.dark) .form-field label {
      color: #cbd5e1;
    }

    .form-field input,
    .form-field textarea {
      width: 100%;
      padding: 0.8125rem 1rem;
      background: #f8fafc;
      border: 1.5px solid #e2e8f0;
      border-radius: 12px;
      font-size: 0.9375rem;
      font-family: inherit;
      color: #1e293b;
      transition: all 0.25s cubic-bezier(0.35, 0, 0.25, 1);
      resize: none;
    }

    .form-field input::placeholder,
    .form-field textarea::placeholder {
      color: #94a3b8;
    }

    .form-field input:focus,
    .form-field textarea:focus {
      outline: none;
      border-color: #818cf8;
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.08);
      background: white;
    }

    :host-context(.dark) .form-field input,
    :host-context(.dark) .form-field textarea {
      background: rgba(30, 41, 59, 0.5);
      border-color: #334155;
      color: #f1f5f9;
    }

    :host-context(.dark) .form-field input:focus,
    :host-context(.dark) .form-field textarea:focus {
      border-color: #6366f1;
      background: rgba(30, 41, 59, 0.8);
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12);
    }

    .field-error {
      color: #ef4444;
      font-size: 0.8125rem;
      font-weight: 500;
    }

    .form-actions {
      display: flex;
      gap: 0.75rem;
      padding-top: 0.5rem;
    }

    .btn-cancel {
      flex: 1;
      padding: 0.75rem 1rem;
      background: transparent;
      border: 1.5px solid #e2e8f0;
      border-radius: 12px;
      color: #475569;
      font-size: 0.875rem;
      font-weight: 600;
      font-family: inherit;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .btn-cancel:hover {
      background: #f8fafc;
      border-color: #cbd5e1;
    }

    :host-context(.dark) .btn-cancel {
      border-color: #334155;
      color: #e2e8f0;
    }

    :host-context(.dark) .btn-cancel:hover {
      background: rgba(30, 41, 59, 0.6);
    }

    .btn-save {
      flex: 1;
      padding: 0.75rem 1rem;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      border: none;
      border-radius: 12px;
      color: white;
      font-size: 0.875rem;
      font-weight: 600;
      font-family: inherit;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
      box-shadow: 0 6px 20px -4px rgba(99, 102, 241, 0.35);
    }

    .btn-save:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 8px 24px -4px rgba(99, 102, 241, 0.45);
    }

    .btn-save:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  `]
})
export class NoteFormComponent implements OnInit {
  @Input() note: Note | null = null;
  @Output() save = new EventEmitter<{ title: string; content: string }>();
  @Output() cancel = new EventEmitter<void>();

  private fb = inject(FormBuilder);

  noteForm: FormGroup = this.fb.group({
    title: ['', [Validators.required]],
    content: ['', [Validators.required]]
  });

  ngOnInit(): void {
    if (this.note) {
      this.noteForm.patchValue({
        title: this.note.title,
        content: this.note.content
      });
    }
  }

  onSubmit(): void {
    if (this.noteForm.valid) {
      this.save.emit(this.noteForm.value);
    }
  }
}
