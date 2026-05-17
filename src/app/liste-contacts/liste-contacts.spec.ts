import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeContactsComponent } from './liste-contacts';

describe('ListeContacts', () => {
  let component: ListeContactsComponent;
  let fixture: ComponentFixture<ListeContactsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeContactsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ListeContactsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
