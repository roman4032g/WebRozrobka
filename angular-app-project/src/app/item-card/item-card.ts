import { Component, Input, Output, EventEmitter } from '@angular/core';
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
  @Output() select = new EventEmitter<WebItem>();

  onSelect(): void {
    this.select.emit(this.item);
  }
}
