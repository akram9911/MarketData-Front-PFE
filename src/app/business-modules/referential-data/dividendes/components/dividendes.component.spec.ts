import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DividendesComponent } from './dividendes.component';

describe('DividendesComponent', () => {
  let component: DividendesComponent;
  let fixture: ComponentFixture<DividendesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DividendesComponent]
    });
    fixture = TestBed.createComponent(DividendesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
