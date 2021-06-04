import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigRoleComponent } from './config-role.component';

describe('ConfigRoleComponent', () => {
  let component: ConfigRoleComponent;
  let fixture: ComponentFixture<ConfigRoleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfigRoleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfigRoleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
