import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewsHomeComponent } from './views-home.component';

describe('ViewsHomeComponent', () => {
  let component: ViewsHomeComponent;
  let fixture: ComponentFixture<ViewsHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewsHomeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewsHomeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
