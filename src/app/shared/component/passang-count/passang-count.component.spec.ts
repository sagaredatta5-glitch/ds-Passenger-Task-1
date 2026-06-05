import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassangCountComponent } from './passang-count.component';

describe('PassangCountComponent', () => {
  let component: PassangCountComponent;
  let fixture: ComponentFixture<PassangCountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PassangCountComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PassangCountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
