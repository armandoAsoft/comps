import { Component, signal } from '@angular/core';
import { ModalComponent } from '../modal/modal.component';
import { DividerComponent } from "../../shared/divider/divider.component";
import { AccordionComponent } from "../accordion/accordion.component";

@Component({
  selector: 'app-mods-home',
  imports: [ModalComponent, DividerComponent, AccordionComponent],
  templateUrl: './mods-home.component.html',
  styleUrl: './mods-home.component.css',
})
export class ModsHomeComponent {
  modalOpen = signal(false);
  items = [
    { title: 'Why is the sky is blue?', content: 'The sky is blue because it is'},
    { title: 'What the orage test like?', content: 'An orange tastes like an orage'},
    { title: 'What color is that cat?', content: 'The cat is an orage color'},
  ]
  
  onClick() {
    this.modalOpen.set(!this.modalOpen());
  }
}
