import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../../service/chat.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-chat-box',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-box.component.html',
  styleUrls: ['./chat-box.component.css']
})
export class ChatBoxComponent implements OnInit {

  message = '';
  messages: any[] = [];

  // 🔥 NEW
  quickQuestions: string[] = [];

  constructor(private chatService: ChatService, private cd: ChangeDetectorRef) {}

  ngOnInit(): void {

    const role = localStorage.getItem('role');

    // 🔥 ROLE BASED QUESTIONS
    if (role === 'Admin') {
      this.quickQuestions = [
        'List users',
        'Active employees',
        'Inactive employees',
        'Departments'
      ];
    } else {
      this.quickQuestions = [
        'My profile',
        'Upload documents'
      ];
    }

    // 🔥 GREETING MESSAGE
    this.messages.push({
      text: 'Hello 👋 I am your AI Assistant. How can I help you today?',
      sender: 'bot'
    });

    // 🔥 SUGGESTIONS MESSAGE
    this.messages.push({
      text: 'Try asking:\n• ' + this.quickQuestions.join('\n• '),
      sender: 'bot'
    });
  }

  sendMessage() {

    if (!this.message.trim()) return;

    this.messages.push({
      text: this.message,
      sender: 'user'
    });

    const request = {
      message: this.message,
      email: localStorage.getItem('email') || '',
      role: localStorage.getItem('role') || '',
      context: 'GENERAL'
    };

    this.message = '';
    this.cd.detectChanges();

    this.chatService.sendMessage(request).subscribe(res => {

      this.messages.push({
        text: res.message,
        sender: 'bot'
      });

      this.cd.detectChanges();

    }, err => {
      this.messages.push({
        text: 'Server error. Please try again.',
        sender: 'bot'
      });

      this.cd.detectChanges();
    });
  }

  // 🔥 CLICK QUESTION
  sendQuickMessage(q: string) {
    this.message = q;
    this.sendMessage();
  }
}