import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmdSidebarComponent } from './cmd-sidebar.component';

describe('CmdSidebarComponent', () => {
  let component: CmdSidebarComponent;
  let fixture: ComponentFixture<CmdSidebarComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmdSidebarComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmdSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
