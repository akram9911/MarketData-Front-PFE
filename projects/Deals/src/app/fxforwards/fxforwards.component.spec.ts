import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FxforwardsComponent } from './fxforwards.component';

describe('FxforwardsComponent', () => {
  let component: FxforwardsComponent;
  let fixture: ComponentFixture<FxforwardsComponent>;

  beforeEach(async(() => {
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
