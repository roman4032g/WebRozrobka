import { Routes } from '@angular/router';

import { Layout } from './layout/layout';
import { ItemListComponent } from './item-list/item-list';
import { ItemDetailsComponent } from './item-details/item-details';
import { ItemFormComponent } from './item-form/item-form';

import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';
import { authGuard } from './shared/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  {
    path: '',
    component: Layout,
    children: [
      { path: 'items', component: ItemListComponent },

      {
        path: 'items/new',
        component: ItemFormComponent,
        canActivate: [authGuard]
      },
      {
        path: 'items/:id/edit',
        component: ItemFormComponent,
        canActivate: [authGuard]
      },

      { path: 'items/:id', component: ItemDetailsComponent },
      { path: '', redirectTo: 'items', pathMatch: 'full' }
    ]
  },

  { path: '**', redirectTo: '' }
];
