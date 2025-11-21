import { Component, Input } from '@angular/core';
import { WebItem } from '../shared/models/item.model';

@Component({
  selector: 'app-item-card',
  standalone: true,
  templateUrl: './item-card.html',
  styleUrl: './item-card.css',
})
export class ItemCardComponent {
  @Input() item!: WebItem;
}
