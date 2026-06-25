import { Component, input } from '@angular/core';

interface Item {
  image: string,
  title: string,
  description: string
}

@Component({
  selector: 'app-item-list',
  imports: [],
  templateUrl: './item-list.component.html',
  styleUrl: './item-list.component.css',
})
export class ItemListComponent {
  items = input<Item[]>([]);
}
