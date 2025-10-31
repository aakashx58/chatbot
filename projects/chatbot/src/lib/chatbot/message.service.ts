import { Injectable, signal } from '@angular/core';
import { Message } from './message';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  public messages = signal<Message[]>([]);

  public addMessage(message: Message) {
    this.messages.update(messages => [...messages, message]);
  }
}
