import { Component, Input } from '@angular/core';
import { WebItem } from '../shared/models/item.model';
import { NgClass, NgIf } from '@angular/common';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [NgClass, NgIf],
  templateUrl: './item-card.html',
  styleUrl: './item-card.css',
})
export class ItemCardComponent {
  @Input() item!: WebItem;
}
