import { Component, input, OnInit, signal } from '@angular/core';

interface Item {
  title: string,
  content: string
}

@Component({
  selector: 'app-accordion',
  imports: [],
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.css',
})
export class AccordionComponent {
  items = input<Item[]>([]);
  openItemIndex = signal(0);

  onClick(index: number) {
    const nextIndex = index === this.openItemIndex() ? -1 : index
    this.openItemIndex.set(nextIndex);
  }
}
