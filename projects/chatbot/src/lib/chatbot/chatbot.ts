import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnDestroy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageService } from './message.service';

@Component({
  selector: 'lib-chatbot',
  imports: [CommonModule],
  templateUrl: './chatbot.html',
  styleUrl: './chatbot.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatbotComponent implements AfterViewInit, OnDestroy {
  public isChatOpen = signal(false);
  public isBotTyping = signal(false);
  private messageService = inject(MessageService);
  public messages = this.messageService.messages;

  @ViewChild('chatMessages') private chatMessagesContainer!: ElementRef;
  private mutationObserver!: MutationObserver;

  public ngAfterViewInit(): void {
    this.mutationObserver = new MutationObserver(() => {
      this.scrollToBottom();
    });

    this.mutationObserver.observe(this.chatMessagesContainer.nativeElement, {
      childList: true,
    });
  }

  public ngOnDestroy(): void {
    this.mutationObserver.disconnect();
  }

  public toggleChat(): void {
    this.isChatOpen.update((isOpen) => !isOpen);
  }

  public sendMessage(text: string): void {
    const trimmedText = text.trim();
    if (trimmedText) {
      this.messageService.addMessage({ text: trimmedText, sender: 'user' });

      this.isBotTyping.set(true);

      setTimeout(() => {
        this.messageService.addMessage({ text: `You said: "${trimmedText}"`, sender: 'bot' });
        this.isBotTyping.set(false);
      }, 1500);
    }
  }

  private scrollToBottom(): void {
    try {
      this.chatMessagesContainer.nativeElement.scrollTop =
        this.chatMessagesContainer.nativeElement.scrollHeight;
    } catch (err) {
      console.error(err);
    }
  }
}
