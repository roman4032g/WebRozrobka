import { Routes } from '@angular/router';

import { Layout } from './layout/layout';
import { ItemListComponent } from './item-list/item-list';
import { ItemDetailsComponent } from './item-details/item-details';
import { ItemFormComponent } from './item-form/item-form';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: 'items', component: ItemListComponent },
      { path: 'items/new', component: ItemFormComponent },
      { path: 'items/:id/edit', component: ItemFormComponent },
      { path: 'items/:id', component: ItemDetailsComponent },
      { path: '', redirectTo: 'items', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];
