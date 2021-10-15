<<<<<<< HEAD
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
=======
import { async, ComponentFixture, TestBed } from "@angular/core/testing";
>>>>>>> dev.doulfakar

import { EquityConfigRicComponent } from "./equity-config-ric.component";

describe("EquityConfigRicComponent", () => {
  let component: EquityConfigRicComponent;
  let fixture: ComponentFixture<EquityConfigRicComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [EquityConfigRicComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EquityConfigRicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
