import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CMDSidebarComponent } from './cmd-sidebar.component';

describe('CMDSidebarComponent', () => {
  let component: CMDSidebarComponent;
  let fixture: ComponentFixture<CMDSidebarComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CMDSidebarComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CMDSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
