import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class MovieService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `https://localhost:7226/api/Movies`;


  getMovies(
    search = '',
  ): Observable<unknown> {
    const normalizedSearch = search.trim();
    let params = new HttpParams();

    if (normalizedSearch) {
      params = params.set('search', normalizedSearch);
    }

    return this.http.get<unknown>(this.endpoint, { params });
  }
}
