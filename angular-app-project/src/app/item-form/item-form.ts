import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from '../shared/services/data.service';
import { WebItem } from '../shared/models/item.model';

@Component({
  standalone: true,
  selector: 'app-item-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './item-form.html',
  styleUrls: ['./item-form.css']
})
export class ItemFormComponent implements OnInit {

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private dataService = inject(DataService);
  private router = inject(Router);

  isEdit = false;
  itemId?: number;

  form = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    difficulty: ['', Validators.required],
    image: ['', Validators.required],
    details: ['']
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEdit = true;
      this.itemId = Number(id);

      this.dataService.getItemById(this.itemId).subscribe(item => {
        if (item) {
          this.form.patchValue(item);
        }
      });
    }
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const data = this.form.value as WebItem;

    if (this.isEdit && this.itemId) {
      this.dataService.updateItem(this.itemId, data);
    } else {
      this.dataService.addItem(data);
    }

    this.router.navigate(['/items']);
  }

  control(name: string) {
    return this.form.get(name);
  }
}
