import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DealsHubComponent } from './deals-hub.component';

describe('DealsHubComponent', () => {
  let component: DealsHubComponent;
  let fixture: ComponentFixture<DealsHubComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DealsHubComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DealsHubComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
