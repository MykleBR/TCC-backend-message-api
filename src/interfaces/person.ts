
// src/interfaces/person.ts
export interface IPerson {
    id?: string
    name: string
    cpf: string
    phone: string
    birthday: Date
    gender?: GenderType
    nationality?: string
    contacts?: { type: 'email' | 'phone' | 'whatsapp', value: string }[]
    person_type: PersonType
    address_id?: string
    created_at?: Date
    updated_at?: Date
    deleted_at?: Date
  }

export enum PersonType {
    ADMIN = 'admin',
    EMPLOYEE = 'employee',
    STUDENT = 'student',
    PARENT = 'parent',
}

export enum GenderType {
    MALE = 'male',
    FEMALE = 'female',
}

