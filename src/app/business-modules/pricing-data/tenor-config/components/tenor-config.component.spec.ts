import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";

import { TenorConfigComponent } from "./tenor-config.component";

describe("TenorConfigComponent", () => {
  let component: TenorConfigComponent;
  let fixture: ComponentFixture<TenorConfigComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [TenorConfigComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TenorConfigComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
