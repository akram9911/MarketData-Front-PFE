import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DocumentationTagsComponent } from './documentation-tags.component';

describe('DocumentationTagsComponent', () => {
  let component: DocumentationTagsComponent;
  let fixture: ComponentFixture<DocumentationTagsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DocumentationTagsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentationTagsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
