// app.component.ts
import { Component, OnInit } from '@angular/core';
import { ContactService } from './contact';
import { Contact } from './contact.interface';
import { ListeContactsComponent } from './liste-contacts/liste-contacts';
import { FormulaireContact } from './formulaire-contact/formulaire-contact';
import { StatsContactsComponent } from './stats-contacts/stats-contacts';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListeContactsComponent,
    FormulaireContact,
    StatsContactsComponent],
  templateUrl: './app.html',
  
})
export class App implements OnInit {
  constructor(private contactService: ContactService) { }
  ngOnInit(): void {
    console.log('App initialisée. Contacts :', this.contactService.getAll().length);
  }
  onContactSauvegarde(contact: Contact): void {
    this.contactService.ajouter(contact);
  }
}