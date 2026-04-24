import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { Message } from './message.model';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private messageSubject = new Subject<Message>();

  sendMessage(message: Message): void {
    this.messageSubject.next(message);
  }

  getMessages(): Observable<Message> {
    return this.messageSubject.asObservable();
  }
}
