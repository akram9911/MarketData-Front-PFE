import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EuroBondZcSettingComponent } from './euro-bond-zc-setting.component';

describe('EuroBondZcSettingComponent', () => {
  let component: EuroBondZcSettingComponent;
  let fixture: ComponentFixture<EuroBondZcSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EuroBondZcSettingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EuroBondZcSettingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
