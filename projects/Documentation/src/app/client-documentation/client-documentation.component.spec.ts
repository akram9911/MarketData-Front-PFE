import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ClientDocumentationComponent } from './client-documentation.component';

describe('ClientDocumentationComponent', () => {
  let component: ClientDocumentationComponent;
  let fixture: ComponentFixture<ClientDocumentationComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ClientDocumentationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClientDocumentationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
