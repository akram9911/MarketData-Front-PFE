import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";

import { CDGCDatatableComponent } from "./cdgc-datatable.component";

describe("CDGCDatatableComponent", () => {
  let component: CDGCDatatableComponent;
  let fixture: ComponentFixture<CDGCDatatableComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [CDGCDatatableComponent]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CDGCDatatableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
