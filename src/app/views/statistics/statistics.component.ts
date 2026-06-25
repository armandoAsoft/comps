import { Component, input } from '@angular/core';

interface Stats {
  value: number,
  label: string
} 

@Component({
  selector: 'app-statistics',
  imports: [],
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.css',
})

export class StatisticsComponent {
  data = input<Stats[]>([]);
}
