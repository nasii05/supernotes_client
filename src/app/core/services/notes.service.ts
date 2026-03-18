import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Note, CreateNotePayload, UpdateNotePayload } from '../models/note.model';

@Injectable({
    providedIn: 'root'
})
export class NotesService {
    private readonly apiUrl = `${environment.apiUrl}/notes`;

    // Signals for reactive state management
    private notes = signal<Note[]>([]);
    private selectedNote = signal<Note | null>(null);
    private isLoading = signal<boolean>(false);
    private error = signal<string | null>(null);

    // Public computed signals
    readonly allNotes = this.notes.asReadonly();
    readonly currentNote = this.selectedNote.asReadonly();
    readonly loading = this.isLoading.asReadonly();
    readonly errorMessage = this.error.asReadonly();
    readonly notesCount = computed(() => this.notes().length);
    readonly hasNotes = computed(() => this.notes().length > 0);

    constructor(private http: HttpClient) { }

    loadNotes(): Observable<Note[]> {
        this.isLoading.set(true);
        this.error.set(null);

        return this.http.get<Note[]>(this.apiUrl).pipe(
            tap((notes) => {
                this.notes.set(notes);
                this.isLoading.set(false);
            }),
            catchError((err) => {
                this.isLoading.set(false);
                const message = err.error?.message || 'Failed to load notes.';
                this.error.set(message);
                return throwError(() => new Error(message));
            })
        );
    }

    getNoteById(id: string): Observable<Note> {
        this.isLoading.set(true);
        this.error.set(null);

        return this.http.get<Note>(`${this.apiUrl}/${id}`).pipe(
            tap((note) => {
                this.selectedNote.set(note);
                this.isLoading.set(false);
            }),
            catchError((err) => {
                this.isLoading.set(false);
                const message = err.error?.message || 'Failed to load note.';
                this.error.set(message);
                return throwError(() => new Error(message));
            })
        );
    }

    createNote(payload: CreateNotePayload): Observable<Note> {
        this.isLoading.set(true);
        this.error.set(null);

        return this.http.post<Note>(this.apiUrl, payload).pipe(
            tap((note) => {
                this.notes.update((current) => [note, ...current]);
                this.isLoading.set(false);
            }),
            catchError((err) => {
                this.isLoading.set(false);
                const message = err.error?.message || 'Failed to create note.';
                this.error.set(message);
                return throwError(() => new Error(message));
            })
        );
    }

    updateNote(id: string, payload: UpdateNotePayload): Observable<Note> {
        this.isLoading.set(true);
        this.error.set(null);

        return this.http.put<Note>(`${this.apiUrl}/${id}`, payload).pipe(
            tap((updatedNote) => {
                this.notes.update((current) =>
                    current.map((note) => (note._id === id ? updatedNote : note))
                );
                if (this.selectedNote()?._id === id) {
                    this.selectedNote.set(updatedNote);
                }
                this.isLoading.set(false);
            }),
            catchError((err) => {
                this.isLoading.set(false);
                const message = err.error?.message || 'Failed to update note.';
                this.error.set(message);
                return throwError(() => new Error(message));
            })
        );
    }

    deleteNote(id: string): Observable<{ message: string }> {
        this.isLoading.set(true);
        this.error.set(null);

        return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`).pipe(
            tap(() => {
                this.notes.update((current) => current.filter((note) => note._id !== id));
                if (this.selectedNote()?._id === id) {
                    this.selectedNote.set(null);
                }
                this.isLoading.set(false);
            }),
            catchError((err) => {
                this.isLoading.set(false);
                const message = err.error?.message || 'Failed to delete note.';
                this.error.set(message);
                return throwError(() => new Error(message));
            })
        );
    }

    selectNote(note: Note | null): void {
        this.selectedNote.set(note);
    }

    clearError(): void {
        this.error.set(null);
    }

    searchNotes(query: string): Note[] {
        const lowerQuery = query.toLowerCase();
        return this.notes().filter(
            (note) =>
                note.title.toLowerCase().includes(lowerQuery) ||
                note.content.toLowerCase().includes(lowerQuery)
        );
    }
}
