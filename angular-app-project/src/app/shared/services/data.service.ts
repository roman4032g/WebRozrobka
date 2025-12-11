import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { WebItem } from '../models/item.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private items: WebItem[] = [
    {
      id: 1,
      title: 'HTML & CSS',
      description: 'Основи створення розмітки та стилізації сторінок.',
      difficulty: 'beginner',
      image: 'https://younglinux.info/images/htmlcss/intro/html5_css3_logo.png',
      details: 'Повний курс: блокові елементи, flexbox, grid, адаптивність.'
    },
    {
      id: 2,
      title: 'JavaScript',
      description: 'Мова програмування для веб-розробки.',
      difficulty: 'intermediate',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx-ff2zb8QcPnQtdO7EfpSCYBLl5Fi3Y1kTg&s',
      details: 'DOM, події, асинхронність, API, патерни розробки.'
    },
    {
      id: 3,
      title: 'Angular',
      description: 'Фреймворк для побудови SPA.',
      difficulty: 'advanced',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuy9JMpL520mudqoHdRbIhbzrXuf4vGHjNBA&s',
      details: 'Компоненти, DI, маршрути, RxJS, сигнали, оптимізація.'
    }
  ];

  private itemsSubject = new BehaviorSubject<WebItem[]>(this.items);
  items$ = this.itemsSubject.asObservable();

  constructor() {}

  getItems(): Observable<WebItem[]> {
    return of(this.items);
  }

  getItemById(id: number): Observable<WebItem | undefined> {
    return of(this.items.find(i => i.id === id));
  }

  private generateId(): number {
    if (this.items.length === 0) return 1;
    return Math.max(...this.items.map(i => i.id)) + 1;
  }

  addItem(data: Omit<WebItem, 'id'>): void {
    const newItem: WebItem = {
      ...data,
      id: this.generateId()
    };

    this.items.push(newItem);
    this.itemsSubject.next([...this.items]);
  }

  updateItem(id: number, data: Omit<WebItem, 'id'>): void {
    const index = this.items.findIndex(i => i.id === id);

    if (index !== -1) {
      this.items[index] = { ...this.items[index], ...data };
      this.itemsSubject.next([...this.items]);
    }
  }

  filterItems(query: string): void {
    if (!query) {
      this.itemsSubject.next(this.items);
      return;
    }

    const lower = query.toLowerCase();
    const filtered = this.items.filter(i =>
      i.title.toLowerCase().includes(lower) ||
      i.description.toLowerCase().includes(lower) ||
      i.difficulty.toLowerCase().includes(lower)
    );

    this.itemsSubject.next(filtered);
  }
}
