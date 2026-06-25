import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appTimes]',
})
export class TimesDirective {
  times = input(0, {alias: 'appTimes'});
  viewContainer = inject(ViewContainerRef);
  templateRef = inject<any>(TemplateRef);

  constructor() {
    this.viewContainer.clear();
    effect(() => {
      for (let i = 0; i < this.times(); i++) {
        this.viewContainer.createEmbeddedView(this.templateRef, {});
      }
    })
  }

}
