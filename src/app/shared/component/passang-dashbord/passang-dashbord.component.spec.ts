import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassangDashbordComponent } from './passang-dashbord.component';

describe('PassangDashbordComponent', () => {
  let component: PassangDashbordComponent;
  let fixture: ComponentFixture<PassangDashbordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PassangDashbordComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PassangDashbordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
