// src/interfaces/message.ts
export interface IMessage {
    id?: string
    template_id?: string
    channel: MessageChannel
    user_id?: string
    person_id?: string
    to: string
    subject?: string
    body: string
    status: MessageStatus
    sent_at?: Date
    error?: string
  }
  
  export enum MessageChannel {
    EMAIL = 'email',
    WHATSAPP = 'whatsapp',
    SMS = 'sms',
    PUSH = 'push'
  }
  
  export enum MessageStatus {
    PENDING = 'pending',
    SENT = 'sent',
    FAILED = 'failed'
  }
  