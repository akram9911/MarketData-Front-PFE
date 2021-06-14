import { async, ComponentFixture, TestBed } from "@angular/core/testing";

import { CDGCDatatableComponent } from "./cdgc-datatable.component";

describe("CDGCDatatableComponent", () => {
  let component: CDGCDatatableComponent;
  let fixture: ComponentFixture<CDGCDatatableComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [CDGCDatatableComponent],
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
