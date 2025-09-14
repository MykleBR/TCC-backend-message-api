// src/interfaces/user.ts
import { IUserCompany } from './user-company'

export interface IUser {
  id?: string
  username: string
  password: string
  status: UserStatus
  email: string
  email_confirmed?: boolean
  roles: UserRole[]
  companies?: IUserCompany[]
  google_id?: string | null
  person_id?: string
  deleted_at?: Date
  updated_at?: Date
  created_at?: Date
}

export enum UserStatus {
  PENDING = 'PD',
  ACTIVE = 'AC',
  VALIDATION = 'VL',
  BLOCKED = 'BK',
}


export const UserStatusList = [
  { key: UserStatus.PENDING, name: 'Pendente', icon: '', color: '' },
  { key: UserStatus.ACTIVE, name: 'Ativo', icon: '', color: '' },
  { key: UserStatus.VALIDATION, name: 'Validação', icon: '', color: '' },
  { key: UserStatus.BLOCKED, name: 'Bloqueado', icon: '', color: '' },
]

export enum UserRole {
  ADMIN = 'admin',
  SERVICE = 'service',
}

