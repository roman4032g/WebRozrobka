import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { ItemListComponent } from './item-list/item-list';
import { ItemDetailsComponent } from './item-details/item-details';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: 'items', component: ItemListComponent },
      { path: 'items/:id', component: ItemDetailsComponent },
      { path: '', redirectTo: 'items', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];
