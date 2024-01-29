import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";

import { JobMonitorComponent } from "./job-monitor.component";

describe("JobMonitorComponent", () => {
  let component: JobMonitorComponent;
  let fixture: ComponentFixture<JobMonitorComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [JobMonitorComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(JobMonitorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
