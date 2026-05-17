import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatsContactsComponent } from './stats-contacts';

describe('StatsContacts', () => {
  let component: StatsContactsComponent;
  let fixture: ComponentFixture<StatsContactsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatsContactsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StatsContactsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
