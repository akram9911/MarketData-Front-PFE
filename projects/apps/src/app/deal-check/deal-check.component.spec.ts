import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DealCheckComponent } from './deal-check.component';

describe('DealCheckComponent', () => {
  let component: DealCheckComponent;
  let fixture: ComponentFixture<DealCheckComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DealCheckComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DealCheckComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
