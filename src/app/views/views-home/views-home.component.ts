import { Component } from '@angular/core';
import { StatisticsComponent } from '../statistics/statistics.component';
import { DividerComponent } from "../../shared/divider/divider.component";
import { ItemListComponent } from '../item-list/item-list.component';
;

@Component({
  selector: 'app-views-home',
  imports: [StatisticsComponent, DividerComponent, ItemListComponent],
  templateUrl: './views-home.component.html',
  styleUrl: './views-home.component.css',
})
export class ViewsHomeComponent {
  stats = [
    { value: 22, label: '# of users' },
    { value: 900, label: 'Revenue' },
    { value: 50, label: 'Reviews' }
  ];

  items = [
    { 
      image: 'couch.jpeg',
      title: 'Couch',
      description: 'This is a fantastic couch to sit on'
    },
    {
      image: 'dressser.jpeg',
      title: 'Dresser',
      description: 'This is a great dresser to put stuff in'
    }
  ]
}
