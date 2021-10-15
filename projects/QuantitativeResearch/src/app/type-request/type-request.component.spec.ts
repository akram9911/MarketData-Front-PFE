import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";

import { TypeRequestComponent } from "./type-request.component";

describe("TypeRequestComponent", () => {
  let component: TypeRequestComponent;
  let fixture: ComponentFixture<TypeRequestComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [TypeRequestComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TypeRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
