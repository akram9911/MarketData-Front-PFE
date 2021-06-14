import { async, ComponentFixture, TestBed } from "@angular/core/testing";

import { BamCurveComponent } from "./bam-curve.component";

describe("BamCurveComponent", () => {
  let component: BamCurveComponent;
  let fixture: ComponentFixture<BamCurveComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [BamCurveComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BamCurveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
