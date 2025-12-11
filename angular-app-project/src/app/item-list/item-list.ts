import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';            // <- додано
import { ItemCardComponent } from '../item-card/item-card';
import { DataService } from '../shared/services/data.service';
import { Observable } from 'rxjs';
import { WebItem } from '../shared/models/item.model';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, ItemCardComponent],
  templateUrl: './item-list.html',
  styleUrls: ['./item-list.css'],
})
export class ItemListComponent {

  items$: Observable<WebItem[]>;
  search: string = '';

  constructor(public dataService: DataService) {
    this.items$ = this.dataService.items$;
  }

  onSearchChange() {
    this.dataService.filterItems(this.search);
  }
}
