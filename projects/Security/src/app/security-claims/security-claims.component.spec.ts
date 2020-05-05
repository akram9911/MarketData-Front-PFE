import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SecurityClaimsComponent } from './security-claims.component';

describe('SecurityClaimsComponent', () => {
  let component: SecurityClaimsComponent;
  let fixture: ComponentFixture<SecurityClaimsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SecurityClaimsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SecurityClaimsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
