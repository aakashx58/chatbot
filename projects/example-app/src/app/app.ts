import { Component, signal } from '@angular/core';
import { ChatbotComponent } from 'chatbot';

@Component({
  selector: 'app-root',
  imports: [ChatbotComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('example-app');
}
