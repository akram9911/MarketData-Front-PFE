import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";

import { TenorComponent } from "./tenor.component";

describe("TenorComponent", () => {
  let component: TenorComponent;
  let fixture: ComponentFixture<TenorComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [TenorComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TenorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
