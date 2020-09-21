import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SolutionsSidebarComponent } from './solutions-sidebar.component';

describe('SolutionsSidebarComponent', () => {
  let component: SolutionsSidebarComponent;
  let fixture: ComponentFixture<SolutionsSidebarComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SolutionsSidebarComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SolutionsSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
