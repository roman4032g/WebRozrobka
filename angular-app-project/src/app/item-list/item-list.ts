import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemCardComponent } from '../item-card/item-card';
import { WebItem } from '../shared/models/item.model';
import { DataService } from '../shared/services/data.service';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemCardComponent],
  templateUrl: './item-list.html',
  styleUrl: './item-list.css',
})
export class ItemListComponent implements OnInit {

  items: WebItem[] = [];
  search: string = '';
  selectedItem?: WebItem;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.items = this.dataService.getItems();
  }

  filteredItems(): WebItem[] {
    if (!this.search) return this.items;

    const lower = this.search.toLowerCase();

    return this.items.filter(item =>
      item.title.toLowerCase().includes(lower) ||
      item.description.toLowerCase().includes(lower) ||
      item.difficulty.toLowerCase().includes(lower)
    );
  }

  onItemSelected(item: WebItem) {
    this.selectedItem = item;
  }
}
