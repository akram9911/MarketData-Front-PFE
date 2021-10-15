<<<<<<< HEAD
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
=======
import { async, ComponentFixture, TestBed } from "@angular/core/testing";
>>>>>>> dev.doulfakar

import { DocumentationVersionComponent } from "./documentation-version.component";

describe("DocumentationVersionComponent", () => {
  let component: DocumentationVersionComponent;
  let fixture: ComponentFixture<DocumentationVersionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [DocumentationVersionComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentationVersionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
