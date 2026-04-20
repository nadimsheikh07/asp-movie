import { RouterOutlet } from '@angular/router';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, SortEvent } from 'primeng/api';
import { finalize } from 'rxjs';
import { Movie } from './models/movie.model';
import { MovieService } from './services/movie.service';

@Component({
  selector: 'app-root',
  imports: [
    TableModule,
    ButtonModule,
    DialogModule,
    PaginatorModule,
    TagModule,
    MessageModule,
    InputTextModule,
    InputGroupModule,
    InputGroupAddonModule,
    ConfirmDialogModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('asp-movie');

  private readonly movieService = inject(MovieService);

  readonly movies = signal<Movie[]>([]);
  readonly loading = signal(false);
  readonly page = signal(1);
  readonly limit = signal(10);
  readonly search = signal('');
  readonly sortField = signal<string>('');
  readonly sortOrder = signal<1 | -1>(1);
  readonly totalRecords = signal(0);
  readonly dialogVisible = signal(false);
  readonly editingCategoryId = signal<number | null>(null);
  readonly errorMessage = signal('');

  constructor() {
    // this.loadMovies();
  }

  onSearchInput(event: Event): void {
    const target = event.target;
    const value = target instanceof HTMLInputElement ? target.value : '';

    this.search.set(value);
    this.loadMovies();
  }

  private loadMovies(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.movieService
      .getMovies(this.search())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (result) => {
          this.movies.set(result as Movie[]);
        },
        error: (error: unknown) => {
          this.errorMessage.set(this.getErrorMessage(error, 'Unable to fetch movies.'));
        },
      });
  }

  private getErrorMessage(error: unknown, fallback: string): string {
    if (typeof error === 'object' && error !== null && 'message' in error) {
      const message = (error as { message?: unknown }).message;
      if (typeof message === 'string' && message.trim().length > 0) {
        return message;
      }
    }

    return fallback;
  }
}
