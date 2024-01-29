import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IssuerSpreadComponent } from './issuer-spread.component';

describe('IssuerSpreadComponent', () => {
  let component: IssuerSpreadComponent;
  let fixture: ComponentFixture<IssuerSpreadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IssuerSpreadComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IssuerSpreadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
