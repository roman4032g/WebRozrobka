import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header';
import { FooterComponent } from './footer/footer';
import { ItemListComponent } from '../item-list/item-list';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    ItemListComponent
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  appName = 'Web — розробка додатків';
}
