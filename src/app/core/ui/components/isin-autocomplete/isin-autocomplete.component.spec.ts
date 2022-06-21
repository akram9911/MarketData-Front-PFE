import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IsinAutocompleteComponent } from './isin-autocomplete.component';

describe('IsinAutocompleteComponent', () => {
  let component: IsinAutocompleteComponent;
  let fixture: ComponentFixture<IsinAutocompleteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IsinAutocompleteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IsinAutocompleteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
