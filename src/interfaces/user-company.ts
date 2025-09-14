// src/interfaces/user-company.ts
export interface IUserCompany {
  id?: string
  id_user?: string
  id_company?: string
  status: UserCompanyStatus
  accepted: boolean
}

export enum UserCompanyStatus {
  PENDING = 'PD',
  ACCEPTED = 'AC',
  BLOCKED = 'BK',
}

export const UserCompanyStatusList = [
  { key: UserCompanyStatus.PENDING, name: 'Pendente', icon: '', color: '' },
  { key: UserCompanyStatus.ACCEPTED, name: 'Aceito', icon: '', color: '' },
  { key: UserCompanyStatus.BLOCKED, name: 'Bloqueado', icon: '', color: '' },
]
