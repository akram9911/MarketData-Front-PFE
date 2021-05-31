import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FixingConfigRicComponent } from './fixing-config-ric.component';

describe('FixingConfigRicComponent', () => {
  let component: FixingConfigRicComponent;
  let fixture: ComponentFixture<FixingConfigRicComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FixingConfigRicComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FixingConfigRicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
