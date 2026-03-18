import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotesService } from '../../core/services/notes.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { LoadingComponent } from '../../shared/components/loading.component';
import { ModalComponent } from '../../shared/components/modal.component';
import { NoteFormComponent } from './note-form.component';
import { Note } from '../../core/models/note.model';
import {
  fadeInUp, fadeIn, slideDown, dropdownAnimation, staggerList, scaleIn
} from '../../shared/animations';

@Component({
  selector: 'app-notes-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, LoadingComponent, ModalComponent, NoteFormComponent],
  animations: [fadeInUp, fadeIn, slideDown, dropdownAnimation, staggerList, scaleIn],
  template: `
    <div class="dashboard" [class.dark-mode]="isDarkMode()">
      <!-- ——— Header ——— -->
      <header class="header" @slideDown>
        <div class="header-inner">
          <!-- Logo -->
          <div class="header-brand">
            <div class="header-logo">
              <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
              </svg>
            </div>
            <span class="header-title">NotesApp</span>
          </div>

          <!-- Search (Desktop) -->
          <div class="search-bar desktop-only">
            <svg class="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input
              type="text"
              [(ngModel)]="searchQuery"
              (ngModelChange)="onSearch($event)"
              placeholder="Search notes..."
              class="search-input"
            />
            @if (searchQuery) {
              <button class="search-clear" (click)="searchQuery = ''; onSearch('')">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            }
          </div>

          <!-- Right Actions -->
          <div class="header-actions">
            <!-- Theme toggle -->
            <button class="icon-btn" (click)="toggleTheme()" title="Toggle theme">
              @if (isDarkMode()) {
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20" class="text-amber-400">
                  <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"/>
                </svg>
              } @else {
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20" class="text-slate-500">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>
                </svg>
              }
            </button>

            <!-- User menu -->
            <div class="user-menu-wrap">
              <button class="user-btn" (click)="showUserMenu = !showUserMenu">
                <div class="user-avatar">
                  {{ authService.userName().charAt(0).toUpperCase() }}
                </div>
                <span class="user-name desktop-only">{{ authService.userName() }}</span>
                <svg class="chevron" [class.open]="showUserMenu" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>

              @if (showUserMenu) {
                <div class="user-dropdown" @dropdown>
                  <div class="dropdown-header">
                    <span class="dropdown-name">{{ authService.userName() }}</span>
                    <span class="dropdown-email">Signed in</span>
                  </div>
                  <div class="dropdown-divider"></div>
                  <button class="dropdown-item danger" (click)="logout()">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                    </svg>
                    Sign Out
                  </button>
                </div>
              }
            </div>
          </div>
        </div>
      </header>

      <!-- ——— Mobile Search ——— -->
      <div class="mobile-search mobile-only" @fadeIn>
        <svg class="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
        <input
          type="text"
          [(ngModel)]="searchQuery"
          (ngModelChange)="onSearch($event)"
          placeholder="Search notes..."
          class="search-input"
        />
      </div>

      <!-- ——— Main Content ——— -->
      <main class="main-content">
        <!-- Page header -->
        <div class="page-header" @fadeInUp>
          <div>
            <h1 class="page-title">My Notes</h1>
            <p class="page-subtitle">
              {{ notesService.notesCount() }} note{{ notesService.notesCount() !== 1 ? 's' : '' }}
            </p>
          </div>
          <button class="btn-create" (click)="openCreateModal()">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
            </svg>
            <span>New Note</span>
          </button>
        </div>

        <!-- Loading -->
        @if (notesService.loading() && !notesService.hasNotes()) {
          <app-loading text="Loading your notes..." />
        }

        <!-- Empty state -->
        @if (!notesService.loading() && !notesService.hasNotes() && !searchQuery) {
          <div class="empty-state" @fadeInUp>
            <div class="empty-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
            </div>
            <h3>No notes yet</h3>
            <p>Create your first note and start capturing ideas.</p>
            <button class="btn-create" (click)="openCreateModal()">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
              </svg>
              <span>Create your first note</span>
            </button>
          </div>
        }

        <!-- No search results -->
        @if (!notesService.loading() && searchQuery && filteredNotes().length === 0) {
          <div class="empty-state" @fadeInUp>
            <div class="empty-icon empty-icon--muted">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </div>
            <h3>No results found</h3>
            <p>Nothing matches "{{ searchQuery }}". Try a different term.</p>
          </div>
        }

        <!-- Notes Grid -->
        @if (filteredNotes().length > 0) {
          <div class="notes-grid" [@staggerList]="filteredNotes().length">
            @for (note of filteredNotes(); track note._id; let i = $index) {
              <div class="note-card" (click)="openEditModal(note)" @fadeInUp>
                <!-- Color accent -->
                <div class="note-accent" [style.background]="getAccentColor(i)"></div>

                <h3 class="note-title line-clamp-1">{{ note.title }}</h3>
                <p class="note-content line-clamp-3">{{ note.content }}</p>

                <div class="note-footer">
                  <span class="note-date">{{ formatDate(note.updatedAt) }}</span>
                  <div class="note-actions">
                    <button class="note-action" (click)="openEditModal(note); $event.stopPropagation()" title="Edit">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                      </svg>
                    </button>
                    <button class="note-action note-action--danger" (click)="confirmDelete(note); $event.stopPropagation()" title="Delete">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            }
          </div>
        }
      </main>

      <!-- ——— Create/Edit Modal ——— -->
      <app-modal
        [isOpen]="showNoteModal()"
        [title]="editingNote() ? 'Edit Note' : 'Create New Note'"
        (close)="closeModal()"
      >
        <app-note-form
          [note]="editingNote()"
          (save)="onSaveNote($event)"
          (cancel)="closeModal()"
        />
      </app-modal>

      <!-- ——— Delete Modal ——— -->
      <app-modal
        [isOpen]="showDeleteModal()"
        title="Delete Note"
        [maxWidth]="420"
        (close)="showDeleteModal.set(false)"
      >
        <div class="delete-confirm">
          <div class="delete-icon">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
            </svg>
          </div>
          <h3>Delete "{{ noteToDelete()?.title }}"?</h3>
          <p>This action cannot be undone.</p>
          <div class="delete-actions">
            <button class="btn-cancel" (click)="showDeleteModal.set(false)">Cancel</button>
            <button class="btn-delete" (click)="deleteNote()">Delete</button>
          </div>
        </div>
      </app-modal>
    </div>
  `,
  styles: [`
    /* ——— Dashboard Layout ——— */
    .dashboard {
      min-height: 100vh;
      background: linear-gradient(168deg, #f8fafc 0%, #eef2ff 50%, #f5f3ff 100%);
      transition: background 0.3s ease;
    }

    .dark-mode.dashboard {
      background: linear-gradient(168deg, #020617 0%, #0f172a 50%, #1e1b4b 100%);
    }

    /* ——— Header ——— */
    .header {
      position: sticky;
      top: 0;
      z-index: 40;
      background: rgba(255, 255, 255, 0.72);
      backdrop-filter: blur(16px) saturate(1.5);
      -webkit-backdrop-filter: blur(16px) saturate(1.5);
      border-bottom: 1px solid rgba(226, 232, 240, 0.6);
      transition: all 0.3s ease;
    }

    .dark-mode .header {
      background: rgba(15, 23, 42, 0.72);
      border-bottom-color: rgba(51, 65, 85, 0.4);
    }

    .header-inner {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 64px;
      gap: 1rem;
    }

    .header-brand {
      display: flex;
      align-items: center;
      gap: 0.625rem;
    }

    .header-logo {
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 10px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      color: white;
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
    }

    .header-title {
      font-size: 1.125rem;
      font-weight: 700;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    /* ——— Search ——— */
    .search-bar {
      flex: 1;
      max-width: 480px;
      position: relative;
    }

    .search-icon {
      position: absolute;
      left: 14px;
      top: 50%;
      transform: translateY(-50%);
      width: 18px;
      height: 18px;
      color: #94a3b8;
      pointer-events: none;
    }

    .search-input {
      width: 100%;
      padding: 0.625rem 2.5rem 0.625rem 2.75rem;
      background: #f1f5f9;
      border: 1.5px solid transparent;
      border-radius: 12px;
      font-size: 0.875rem;
      font-family: inherit;
      color: #334155;
      transition: all 0.25s ease;
    }

    .search-input::placeholder {
      color: #94a3b8;
    }

    .search-input:focus {
      outline: none;
      background: white;
      border-color: #c7d2fe;
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.08);
    }

    .dark-mode .search-input {
      background: rgba(30, 41, 59, 0.6);
      color: #e2e8f0;
    }

    .dark-mode .search-input:focus {
      background: rgba(30, 41, 59, 0.9);
      border-color: #4338ca;
    }

    .search-clear {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      cursor: pointer;
      color: #94a3b8;
      border-radius: 6px;
      transition: all 0.15s ease;
    }

    .search-clear:hover {
      background: #e2e8f0;
      color: #475569;
    }

    .search-clear svg {
      width: 14px;
      height: 14px;
    }

    /* ——— Header Actions ——— */
    .header-actions {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .icon-btn {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f1f5f9;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .icon-btn:hover {
      background: #e2e8f0;
      transform: scale(1.05);
    }

    .dark-mode .icon-btn {
      background: rgba(30, 41, 59, 0.6);
    }

    .dark-mode .icon-btn:hover {
      background: rgba(30, 41, 59, 0.9);
    }

    .text-amber-400 { color: #fbbf24; }
    .text-slate-500 { color: #64748b; }

    /* ——— User Menu ——— */
    .user-menu-wrap {
      position: relative;
    }

    .user-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.375rem;
      background: transparent;
      border: none;
      cursor: pointer;
      border-radius: 10px;
      transition: all 0.2s ease;
    }

    .user-btn:hover {
      background: #f1f5f9;
    }

    .dark-mode .user-btn:hover {
      background: rgba(30, 41, 59, 0.6);
    }

    .user-avatar {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 0.8125rem;
      font-weight: 700;
      box-shadow: 0 2px 8px rgba(99, 102, 241, 0.25);
    }

    .user-name {
      font-size: 0.875rem;
      font-weight: 500;
      color: #334155;
    }

    .dark-mode .user-name {
      color: #e2e8f0;
    }

    .chevron {
      width: 16px;
      height: 16px;
      color: #94a3b8;
      transition: transform 0.25s ease;
    }

    .chevron.open {
      transform: rotate(180deg);
    }

    /* ——— Dropdown ——— */
    .user-dropdown {
      position: absolute;
      right: 0;
      top: calc(100% + 8px);
      width: 200px;
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 14px;
      box-shadow: 0 20px 40px -8px rgba(0, 0, 0, 0.12);
      overflow: hidden;
      z-index: 50;
    }

    .dark-mode .user-dropdown {
      background: #1e293b;
      border-color: #334155;
      box-shadow: 0 20px 40px -8px rgba(0, 0, 0, 0.4);
    }

    .dropdown-header {
      padding: 0.875rem 1rem;
    }

    .dropdown-name {
      display: block;
      font-weight: 600;
      font-size: 0.875rem;
      color: #1e293b;
    }

    .dark-mode .dropdown-name {
      color: #f1f5f9;
    }

    .dropdown-email {
      display: block;
      font-size: 0.8125rem;
      color: #94a3b8;
      margin-top: 0.125rem;
    }

    .dropdown-divider {
      height: 1px;
      background: #e2e8f0;
    }

    .dark-mode .dropdown-divider {
      background: #334155;
    }

    .dropdown-item {
      display: flex;
      align-items: center;
      gap: 0.625rem;
      width: 100%;
      padding: 0.75rem 1rem;
      background: transparent;
      border: none;
      cursor: pointer;
      font-size: 0.875rem;
      font-family: inherit;
      transition: all 0.15s ease;
      text-align: left;
    }

    .dropdown-item.danger {
      color: #ef4444;
    }

    .dropdown-item.danger:hover {
      background: rgba(239, 68, 68, 0.06);
    }

    .dark-mode .dropdown-item.danger:hover {
      background: rgba(239, 68, 68, 0.12);
    }

    .dropdown-item svg {
      width: 18px;
      height: 18px;
    }

    /* ——— Mobile Search ——— */
    .mobile-search {
      padding: 0.5rem 1rem 0.75rem;
      position: relative;
    }

    .mobile-search .search-input {
      padding-left: 2.75rem;
    }

    /* ——— Responsive Helpers ——— */
    .desktop-only { display: none; }
    .mobile-only { display: block; }

    @media (min-width: 768px) {
      .desktop-only { display: flex; }
      .mobile-only { display: none; }
    }

    /* ——— Main Content ——— */
    .main-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem 1.5rem 3rem;
    }

    .page-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 2rem;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .page-title {
      font-size: 1.75rem;
      font-weight: 800;
      color: #0f172a;
      letter-spacing: -0.03em;
    }

    .dark-mode .page-title {
      color: #f1f5f9;
    }

    .page-subtitle {
      color: #94a3b8;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }

    /* ——— Create Button ——— */
    .btn-create {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.25rem;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      border: none;
      border-radius: 12px;
      color: white;
      font-size: 0.875rem;
      font-weight: 600;
      font-family: inherit;
      cursor: pointer;
      box-shadow: 0 6px 20px -4px rgba(99, 102, 241, 0.4);
      transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
      position: relative;
      overflow: hidden;
    }

    .btn-create::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .btn-create:hover::before {
      opacity: 1;
    }

    .btn-create:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 28px -4px rgba(99, 102, 241, 0.5);
    }

    .btn-create:active {
      transform: translateY(0);
    }

    .btn-create svg {
      width: 18px;
      height: 18px;
    }

    /* ——— Empty State ——— */
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 4rem 1.5rem;
      text-align: center;
    }

    .empty-icon {
      width: 80px;
      height: 80px;
      border-radius: 24px;
      background: linear-gradient(135deg, #eef2ff, #ede9fe);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.5rem;
    }

    .dark-mode .empty-icon {
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.15));
    }

    .empty-icon--muted {
      background: #f1f5f9 !important;
    }

    .dark-mode .empty-icon--muted {
      background: rgba(30, 41, 59, 0.6) !important;
    }

    .empty-icon svg {
      width: 40px;
      height: 40px;
      color: #6366f1;
    }

    .empty-icon--muted svg {
      color: #94a3b8;
    }

    .empty-state h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: #1e293b;
      margin-bottom: 0.5rem;
    }

    .dark-mode .empty-state h3 {
      color: #f1f5f9;
    }

    .empty-state p {
      color: #94a3b8;
      margin-bottom: 1.5rem;
      max-width: 320px;
    }

    /* ——— Notes Grid ——— */
    .notes-grid {
      display: grid;
      grid-template-columns: repeat(1, 1fr);
      gap: 1rem;
    }

    @media (min-width: 640px) {
      .notes-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (min-width: 1024px) {
      .notes-grid {
        grid-template-columns: repeat(3, 1fr);
        gap: 1.25rem;
      }
    }

    /* ——— Note Card ——— */
    .note-card {
      position: relative;
      background: white;
      border: 1px solid rgba(226, 232, 240, 0.8);
      border-radius: 16px;
      padding: 1.5rem;
      cursor: pointer;
      transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      overflow: hidden;
    }

    .note-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 16px 40px -8px rgba(99, 102, 241, 0.12);
      border-color: #c7d2fe;
    }

    .dark-mode .note-card {
      background: rgba(30, 41, 59, 0.6);
      border-color: rgba(51, 65, 85, 0.5);
    }

    .dark-mode .note-card:hover {
      border-color: rgba(99, 102, 241, 0.4);
      box-shadow: 0 16px 40px -8px rgba(0, 0, 0, 0.3);
    }

    .note-accent {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      border-radius: 3px 3px 0 0;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .note-card:hover .note-accent {
      opacity: 1;
    }

    .note-title {
      font-size: 1rem;
      font-weight: 700;
      color: #1e293b;
      margin-bottom: 0.5rem;
      transition: color 0.2s ease;
    }

    .note-card:hover .note-title {
      color: #6366f1;
    }

    .dark-mode .note-title {
      color: #f1f5f9;
    }

    .dark-mode .note-card:hover .note-title {
      color: #818cf8;
    }

    .note-content {
      font-size: 0.875rem;
      color: #64748b;
      line-height: 1.6;
      margin-bottom: 1rem;
    }

    .dark-mode .note-content {
      color: #94a3b8;
    }

    .note-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 0.875rem;
      border-top: 1px solid #f1f5f9;
    }

    .dark-mode .note-footer {
      border-top-color: rgba(51, 65, 85, 0.5);
    }

    .note-date {
      font-size: 0.75rem;
      color: #94a3b8;
      font-weight: 500;
    }

    .note-actions {
      display: flex;
      gap: 0.25rem;
      opacity: 0;
      transition: opacity 0.25s ease;
    }

    .note-card:hover .note-actions {
      opacity: 1;
    }

    .note-action {
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      cursor: pointer;
      border-radius: 8px;
      color: #94a3b8;
      transition: all 0.2s ease;
    }

    .note-action:hover {
      background: #eef2ff;
      color: #6366f1;
    }

    .note-action--danger:hover {
      background: #fef2f2;
      color: #ef4444;
    }

    .dark-mode .note-action:hover {
      background: rgba(99, 102, 241, 0.12);
    }

    .dark-mode .note-action--danger:hover {
      background: rgba(239, 68, 68, 0.12);
    }

    .note-action svg {
      width: 16px;
      height: 16px;
    }

    /* ——— Delete Confirmation ——— */
    .delete-confirm {
      text-align: center;
      padding: 0.5rem 0;
    }

    .delete-icon {
      width: 56px;
      height: 56px;
      border-radius: 16px;
      background: #fef2f2;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.25rem;
    }

    .dark-mode .delete-icon {
      background: rgba(239, 68, 68, 0.12);
    }

    .delete-icon svg {
      width: 28px;
      height: 28px;
      color: #ef4444;
    }

    .delete-confirm h3 {
      font-size: 1.125rem;
      font-weight: 700;
      color: #1e293b;
      margin-bottom: 0.5rem;
    }

    .dark-mode .delete-confirm h3 {
      color: #f1f5f9;
    }

    .delete-confirm p {
      color: #94a3b8;
      font-size: 0.875rem;
      margin-bottom: 1.5rem;
    }

    .delete-actions {
      display: flex;
      gap: 0.75rem;
      justify-content: center;
    }

    .btn-cancel {
      padding: 0.625rem 1.25rem;
      background: transparent;
      border: 1.5px solid #e2e8f0;
      border-radius: 10px;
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

    .dark-mode .btn-cancel {
      border-color: #334155;
      color: #e2e8f0;
    }

    .dark-mode .btn-cancel:hover {
      background: rgba(30, 41, 59, 0.6);
    }

    .btn-delete {
      padding: 0.625rem 1.25rem;
      background: #ef4444;
      border: none;
      border-radius: 10px;
      color: white;
      font-size: 0.875rem;
      font-weight: 600;
      font-family: inherit;
      cursor: pointer;
      transition: all 0.2s ease;
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.25);
    }

    .btn-delete:hover {
      background: #dc2626;
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(239, 68, 68, 0.3);
    }

    /* ——— Mobile tweaks ——— */
    @media (max-width: 640px) {
      .main-content {
        padding: 1.5rem 1rem 3rem;
      }

      .page-title {
        font-size: 1.375rem;
      }
    }
  `]
})
export class NotesDashboardComponent implements OnInit {
  notesService = inject(NotesService);
  authService = inject(AuthService);
  private toastService = inject(ToastService);
  private router = inject(Router);

  searchQuery = '';
  showUserMenu = false;

  showNoteModal = signal(false);
  showDeleteModal = signal(false);
  editingNote = signal<Note | null>(null);
  noteToDelete = signal<Note | null>(null);
  filteredNotes = signal<Note[]>([]);
  isDarkMode = signal(false);

  // Curated accent colors per note card
  private accentColors = [
    'linear-gradient(90deg, #6366f1, #818cf8)',
    'linear-gradient(90deg, #8b5cf6, #a78bfa)',
    'linear-gradient(90deg, #ec4899, #f472b6)',
    'linear-gradient(90deg, #14b8a6, #5eead4)',
    'linear-gradient(90deg, #f59e0b, #fbbf24)',
    'linear-gradient(90deg, #06b6d4, #67e8f9)',
    'linear-gradient(90deg, #ef4444, #f87171)',
    'linear-gradient(90deg, #22c55e, #86efac)',
  ];

  getAccentColor(index: number): string {
    return this.accentColors[index % this.accentColors.length];
  }

  ngOnInit(): void {
    this.loadNotes();
    this.checkTheme();

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
      if (!(e.target as HTMLElement).closest('.user-menu-wrap')) {
        this.showUserMenu = false;
      }
    });
  }

  loadNotes(): void {
    this.notesService.loadNotes().subscribe({
      next: (notes) => {
        this.filteredNotes.set(notes);
      },
      error: () => {
        this.toastService.error('Failed to load notes');
      }
    });
  }

  onSearch(query: string): void {
    if (query.trim()) {
      this.filteredNotes.set(this.notesService.searchNotes(query));
    } else {
      this.filteredNotes.set(this.notesService.allNotes());
    }
  }

  openCreateModal(): void {
    this.editingNote.set(null);
    this.showNoteModal.set(true);
  }

  openEditModal(note: Note): void {
    this.editingNote.set(note);
    this.showNoteModal.set(true);
  }

  closeModal(): void {
    this.showNoteModal.set(false);
    this.editingNote.set(null);
  }

  onSaveNote(data: { title: string; content: string }): void {
    const editing = this.editingNote();

    if (editing) {
      this.notesService.updateNote(editing._id, data).subscribe({
        next: () => {
          this.toastService.success('Note updated successfully');
          this.closeModal();
          this.filteredNotes.set(this.notesService.allNotes());
        },
        error: () => {
          this.toastService.error('Failed to update note');
        }
      });
    } else {
      this.notesService.createNote(data).subscribe({
        next: () => {
          this.toastService.success('Note created successfully');
          this.closeModal();
          this.filteredNotes.set(this.notesService.allNotes());
        },
        error: () => {
          this.toastService.error('Failed to create note');
        }
      });
    }
  }

  confirmDelete(note: Note): void {
    this.noteToDelete.set(note);
    this.showDeleteModal.set(true);
  }

  deleteNote(): void {
    const note = this.noteToDelete();
    if (note) {
      this.notesService.deleteNote(note._id).subscribe({
        next: () => {
          this.toastService.success('Note deleted successfully');
          this.showDeleteModal.set(false);
          this.noteToDelete.set(null);
          this.filteredNotes.set(this.notesService.allNotes());
        },
        error: () => {
          this.toastService.error('Failed to delete note');
        }
      });
    }
  }

  logout(): void {
    this.authService.logout();
    this.toastService.info('Signed out successfully');
  }

  checkTheme(): void {
    const isDark = localStorage.getItem('theme') === 'dark' ||
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    this.isDarkMode.set(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }

  toggleTheme(): void {
    const newTheme = !this.isDarkMode();
    this.isDarkMode.set(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', newTheme);
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
}
