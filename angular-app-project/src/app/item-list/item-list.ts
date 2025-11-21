import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemCardComponent } from '../item-card/item-card';
import { WebItem } from '../shared/models/item.model';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule, ItemCardComponent],
  templateUrl: './item-list.html',
  styleUrl: './item-list.css',
})
export class ItemListComponent {

  items: WebItem[] = [
    {
      id: 1,
      title: 'HTML & CSS',
      description: 'Основи створення розмітки та стилізації сторінок.',
      difficulty: 'beginner',
    },
    {
      id: 2,
      title: 'JavaScript',
      description: 'Мова програмування для веб-розробки.',
      difficulty: 'intermediate',
    },
    {
      id: 3,
      title: 'Angular',
      description: 'Фреймворк для побудови SPA.',
      difficulty: 'advanced',
    }
  ];
}
