import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PswAutocompleteComponent } from './psw-autocomplete.component';

describe('PswAutocompleteComponent', () => {
  let component: PswAutocompleteComponent;
  let fixture: ComponentFixture<PswAutocompleteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PswAutocompleteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PswAutocompleteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
