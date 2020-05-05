import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddinsComponent } from './addins.component';

describe('AddinsComponent', () => {
  let component: AddinsComponent;
  let fixture: ComponentFixture<AddinsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddinsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddinsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
