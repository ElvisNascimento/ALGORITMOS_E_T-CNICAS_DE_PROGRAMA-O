import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ChatService } from './chat.service';
import { Message, Role } from './message.model';

@Component({
  selector: 'app-chat-room',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-room.component.html',
  styleUrls: ['./chat-room.component.css']
})
export class ChatRoomComponent implements OnInit, OnDestroy {
  @Input() campaignId!: string;
  @Input() sessionId!: string;

  messages: Message[] = [];
  newMessage: string = '';
  selectedRole: Role = 'PLAYER';
  userName: string = 'User';

  private subscription: Subscription = new Subscription();

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {
    this.subscription.add(
      this.chatService.getMessages().subscribe((message: Message) => {
        if (message.campaignId === this.campaignId && message.sessionId === this.sessionId) {
          this.messages.push(message);
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  send(): void {
    if (this.newMessage.trim()) {
      const message: Message = {
        sender: this.userName,
        content: this.newMessage,
        role: this.selectedRole,
        timestamp: new Date(),
        campaignId: this.campaignId,
        sessionId: this.sessionId
      };
      this.chatService.sendMessage(message);
      this.newMessage = '';
    }
  }
}
