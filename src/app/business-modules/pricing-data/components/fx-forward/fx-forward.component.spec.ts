import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";

import { FxForwardComponent } from "./fx-forward.component";

describe("FxForwardComponent", () => {
  let component: FxForwardComponent;
  let fixture: ComponentFixture<FxForwardComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [FxForwardComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FxForwardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
