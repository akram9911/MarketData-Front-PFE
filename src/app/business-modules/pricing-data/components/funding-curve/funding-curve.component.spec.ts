import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";

import { FundingCurveComponent } from "./funding-curve.component";

describe("FundingCurveComponent", () => {
  let component: FundingCurveComponent;
  let fixture: ComponentFixture<FundingCurveComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [FundingCurveComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FundingCurveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
