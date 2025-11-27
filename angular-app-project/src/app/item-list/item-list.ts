import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemCardComponent } from '../item-card/item-card';
import { WebItem } from '../shared/models/item.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemCardComponent],
  templateUrl: './item-list.html',
  styleUrl: './item-list.css',
})
export class ItemListComponent {
  search: string = '';

  items: WebItem[] = [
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

  filteredItems(): WebItem[] {
    const q = this.search.trim().toLowerCase();
    if (!q) return this.items;
    return this.items.filter(i =>
      i.title.toLowerCase().includes(q) ||
      i.description.toLowerCase().includes(q) ||
      i.difficulty.toLowerCase().includes(q)
    );
  }
  onItemSelected(item: WebItem): void {
    console.log('Обрано модуль:', item);
  }
}
