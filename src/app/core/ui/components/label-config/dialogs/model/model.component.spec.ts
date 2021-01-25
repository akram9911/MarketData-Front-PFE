import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import {BaseModelComponent  } from './model.component';

describe('ModelComponent', () => {
  let component: BaseModelComponent;
  let fixture: ComponentFixture<BaseModelComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BaseModelComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BaseModelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
