import { async, ComponentFixture, TestBed } from "@angular/core/testing";

import { PswFaqComponent } from "./psw-faq.component";

describe("CmdFaqComponent", () => {
  let component: PswFaqComponent;
  let fixture: ComponentFixture<PswFaqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PswFaqComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PswFaqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
