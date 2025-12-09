import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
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
export class ItemListComponent implements OnInit, OnDestroy {

  items: WebItem[] = [];
  search: string = '';

  private sub!: Subscription;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.sub = this.dataService.items$.subscribe(data => {
      this.items = data;
    });
  }

  onSearchChange() {
    this.dataService.filterItems(this.search);
  }

  ngOnDestroy(): void {
    if (this.sub) this.sub.unsubscribe();
  }
}
