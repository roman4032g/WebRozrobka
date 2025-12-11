import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { WebItem } from '../models/item.model';
import { BehaviorSubject, catchError, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private itemsSubject = new BehaviorSubject<WebItem[]>([]);
  items$ = this.itemsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getItems() {
    return this.http.get<WebItem[]>('/items').pipe(
      tap(items => this.itemsSubject.next(items)),
      catchError(err => {
        console.error('Помилка завантаження items:', err);
        return of([]);
      })
    );
  }


  getItemById(id: number) {
    return this.http.get<WebItem>(`/items/${id}`).pipe(
      catchError(err => {
        console.error('Помилка завантаження item:', err);
        return of(undefined);
      })
    );
  }


  addItem(data: Omit<WebItem, 'id'>) {
    return this.http.post<WebItem>('/items', data).pipe(
      tap(() => this.getItems().subscribe()),
      catchError(err => {
        console.error('Помилка додавання item:', err);
        return of(null);
      })
    );
  }


  updateItem(id: number, data: Omit<WebItem, 'id'>) {
    return this.http.put<WebItem>(`/items/${id}`, data).pipe(
      tap(() => this.getItems().subscribe()),
      catchError(err => {
        console.error('Помилка оновлення item:', err);
        return of(null);
      })
    );
  }
  filterItems(query: string) {
    const current = this.itemsSubject.value;

    if (!query) {
      this.itemsSubject.next(current);
      return;
    }

    const lower = query.toLowerCase();
    const filtered = current.filter(i =>
      i.title.toLowerCase().includes(lower) ||
      i.description.toLowerCase().includes(lower) ||
      i.difficulty.toLowerCase().includes(lower)
    );

    this.itemsSubject.next(filtered);
  }
}
