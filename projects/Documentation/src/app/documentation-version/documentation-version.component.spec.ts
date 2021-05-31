import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DocumentationVersionComponent } from './documentation-version.component';

describe('DocumentationVersionComponent', () => {
  let component: DocumentationVersionComponent;
  let fixture: ComponentFixture<DocumentationVersionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DocumentationVersionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentationVersionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
