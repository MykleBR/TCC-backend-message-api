// src/interfaces/message-template.ts
export interface IMessageTemplate {
    id?: string
    name: string
    type: MessageTemplateType
    subject?: string
    content: string
  }
  
  export enum MessageTemplateType {
    EMAIL = 'email',
    WHATSAPP = 'whatsapp',
    SMS = 'sms',
    PUSH = 'push'
  }
  