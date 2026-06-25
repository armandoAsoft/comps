import { Component } from '@angular/core';
import { TableComponent } from '../table/table.component';
import { DividerComponent } from "../../shared/divider/divider.component";
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TabsComponent } from '../tabs/tabs.component';

@Component({
  selector: 'app-collections-home',
  imports: [TableComponent, DividerComponent, RouterLink, RouterLinkActive, TabsComponent],
  templateUrl: './collections-home.component.html',
  styleUrl: './collections-home.component.css',
})
export class CollectionsHomeComponent {
  data = [
    { name: 'James', age: 24, job: 'Designer', employed: true},
    { name: 'Jill', age: 26, job: 'Engineer', employed: false},
    { name: 'Elyse', age: 25, job: 'Engineer', employed: true}
  ];
  headers = [
    { key: 'employed', label: 'Has a job?'},
    { key: 'name', label: 'Name', },
    { key: 'age', label: 'Age'},
    { key: 'job', label: 'Job'}
  ];
}
