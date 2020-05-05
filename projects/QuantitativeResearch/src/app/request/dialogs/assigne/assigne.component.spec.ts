import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AssigneComponent } from './assigne.component';

describe('AssigneComponent', () => {
  let component: AssigneComponent;
  let fixture: ComponentFixture<AssigneComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AssigneComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AssigneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
