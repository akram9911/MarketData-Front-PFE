import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FxspotsComponent } from './fxspots.component';

describe('FxspotsComponent', () => {
  let component: FxspotsComponent;
  let fixture: ComponentFixture<FxspotsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FxspotsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FxspotsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
