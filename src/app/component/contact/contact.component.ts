import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HeadLineComponent } from '../shared/head-line/head-line.component';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, HeadLineComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  userName = '';
  userAge = '';
  userEmail = '';
  userPass = '';
}
