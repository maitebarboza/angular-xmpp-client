import { Component } from '@angular/core';
import { ConnectionForm } from '../connection-form/connection-form';

@Component({
  imports: [ConnectionForm],
  selector: 'app-connection-page',
  styleUrl: './connection-page.scss',
  templateUrl: './connection-page.html',
})
export class ConnectionPage {}
