import { Component, input, OnInit } from '@angular/core';
import { TimesDirective } from "../times.directive";

@Component({
  selector: 'app-placeholder',
  imports: [TimesDirective],
  templateUrl: './placeholder.component.html',
  styleUrl: './placeholder.component.css',
})
export class PlaceholderComponent implements OnInit {
  header = input(true);
  lines = input(3)
  
  ngOnInit(): void {
    
  }
}
