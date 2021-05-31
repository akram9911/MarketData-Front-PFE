import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FxforwardsComponent } from './fxforwards.component';

describe('FxforwardsComponent', () => {
  let component: FxforwardsComponent;
  let fixture: ComponentFixture<FxforwardsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FxforwardsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FxforwardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
