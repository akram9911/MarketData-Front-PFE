import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DocumentationCategoriesComponent } from './documentation-categories.component';

describe('DocumentationCategoriesComponent', () => {
  let component: DocumentationCategoriesComponent;
  let fixture: ComponentFixture<DocumentationCategoriesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DocumentationCategoriesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentationCategoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
