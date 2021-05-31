import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DocumentationSummaryComponent } from './documentation-summary.component';

describe('DocumentationSummaryComponent', () => {
  let component: DocumentationSummaryComponent;
  let fixture: ComponentFixture<DocumentationSummaryComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DocumentationSummaryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentationSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
