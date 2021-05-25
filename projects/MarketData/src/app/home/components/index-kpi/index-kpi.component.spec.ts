import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexKpiComponent } from './index-kpi.component';

describe('IndexKpiComponent', () => {
  let component: IndexKpiComponent;
  let fixture: ComponentFixture<IndexKpiComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IndexKpiComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IndexKpiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
