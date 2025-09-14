// src/interfaces/support-ticket.ts
export interface ISupportTicket {
    id?: string
    user_id?: string
    person_id?: string
    subject: string
    message: string
    status: SupportTicketStatus
  }
  
  export enum SupportTicketStatus {
    OPEN = 'open',
    IN_PROGRESS = 'in_progress',
    CLOSED = 'closed'
  }
  