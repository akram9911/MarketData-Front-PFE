import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CmdFaqComponent } from './cmd-faq.component';

describe('CmdFaqComponent', () => {
  let component: CmdFaqComponent;
  let fixture: ComponentFixture<CmdFaqComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CmdFaqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmdFaqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
