import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SeedCorpActionComponent } from './seed-corp-action.component';

describe('SeedCorpActionComponent', () => {
  let component: SeedCorpActionComponent;
  let fixture: ComponentFixture<SeedCorpActionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SeedCorpActionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SeedCorpActionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
