import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ForexConfigRicComponent } from './forex-config-ric.component';

describe('ForexConfigRicComponent', () => {
  let component: ForexConfigRicComponent;
  let fixture: ComponentFixture<ForexConfigRicComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ForexConfigRicComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ForexConfigRicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
