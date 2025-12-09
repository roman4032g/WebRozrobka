import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { WebItem } from '../models/item.model';
import { map } from 'rxjs/operators';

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
      image: 'https://younglinux.info/images/htmlcss/intro/html5_css3_logo.png'
    },
    {
      id: 2,
      title: 'JavaScript',
      description: 'Мова програмування для веб-розробки.',
      difficulty: 'intermediate',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx-ff2zb8QcPnQtdO7EfpSCYBLl5Fi3Y1kTg&s'
    },
    {
      id: 3,
      title: 'Angular',
      description: 'Фреймворк для побудови SPA.',
      difficulty: 'advanced',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuy9JMpL520mudqoHdRbIhbzrXuf4vGHjNBA&s'
    }
  ];

  private itemsSubject = new BehaviorSubject<WebItem[]>(this.items);

  items$ = this.itemsSubject.asObservable();

  constructor() {}

  getItems(): Observable<WebItem[]> {
    return of(this.items);
  }

  filterItems(query: string) {
    const lower = query.toLowerCase();

    const filtered = this.items.filter(item =>
      item.title.toLowerCase().includes(lower) ||
      item.description.toLowerCase().includes(lower) ||
      item.difficulty.toLowerCase().includes(lower)
    );

    this.itemsSubject.next(filtered);
  }
}
