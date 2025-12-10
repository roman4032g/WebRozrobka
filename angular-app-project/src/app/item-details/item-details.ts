import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../shared/services/data.service';
import { WebItem } from '../shared/models/item.model';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-item-details',
  imports: [CommonModule],
  templateUrl: './item-details.html',
})
export class ItemDetailsComponent implements OnInit {

  item?: WebItem;

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.dataService.getItemById(id).subscribe(i => {
      this.item = i;
    });
  }
}
