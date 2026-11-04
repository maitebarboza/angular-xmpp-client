import { Component, signal } from '@angular/core';
import { form, required, FormField, FormRoot } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  imports: [
    FormField,
    FormRoot,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  selector: 'app-connection-form',
  styleUrl: './connection-form.scss',
  templateUrl: './connection-form.html',
})
export class ConnectionForm {

  model = signal({
    jid: '',
    password: ''
  });

  connectionForm = form(this.model, path => {
    required(path.jid);
    required(path.password);
  });
}
