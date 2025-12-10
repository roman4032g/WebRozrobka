
import { Component, Input } from '@angular/core';
import { WebItem } from '../shared/models/item.model';
import { NgIf, NgClass } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TruncatePipe } from '../shared/pipes/truncate.pipe';
import { HoverHighlightDirective } from '../shared/directives/hover-highlight.directive';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [NgIf, NgClass, RouterModule, TruncatePipe, HoverHighlightDirective],
  templateUrl: './item-card.html',
  styleUrl: './item-card.css',
})
export class ItemCardComponent {
  @Input() item!: WebItem;
}
