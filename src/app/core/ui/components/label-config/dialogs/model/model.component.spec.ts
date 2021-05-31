import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import {BaseModelComponent  } from './model.component';

describe('ModelComponent', () => {
  let component: BaseModelComponent;
  let fixture: ComponentFixture<BaseModelComponent>;

  beforeEach(waitForAsync(() => {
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
