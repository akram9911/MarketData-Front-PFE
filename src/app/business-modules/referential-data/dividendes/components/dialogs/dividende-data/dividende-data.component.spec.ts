import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DividendeDataComponent } from './dividende-data.component';

describe('DividendeDataComponent', () => {
  let component: DividendeDataComponent;
  let fixture: ComponentFixture<DividendeDataComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DividendeDataComponent]
    });
    fixture = TestBed.createComponent(DividendeDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
