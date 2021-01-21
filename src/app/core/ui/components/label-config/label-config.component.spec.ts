import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LabelConfigComponent } from './label-config.component';

describe('LabelConfigComponent', () => {
  let component: LabelConfigComponent;
  let fixture: ComponentFixture<LabelConfigComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LabelConfigComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LabelConfigComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
