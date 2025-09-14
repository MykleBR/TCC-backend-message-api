// src/interfaces/notification.ts
export interface INotification {
    id?: string
    user_id?: string
    person_id?: string
    title: string
    description?: string
    read: boolean
    created_at?: Date
  }
  