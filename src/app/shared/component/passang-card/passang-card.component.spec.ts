import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassangCardComponent } from './passang-card.component';

describe('PassangCardComponent', () => {
  let component: PassangCardComponent;
  let fixture: ComponentFixture<PassangCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PassangCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PassangCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
