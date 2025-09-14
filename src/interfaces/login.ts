// src/interfaces/login.ts
import { UserRole } from './user'

export enum LoginType {
  ADMIN = 'admin',
  COMPANY = 'company',
  SERVICE = 'service',
  NONE = 'none',
}

export interface ILoginUser {
  id_user: string
  id_company?: string
  roles?: Array<'admin' | 'service' | UserRole>
  mode: LoginType | 'admin' | 'company' | 'service' | 'none'
}
