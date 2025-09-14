// src/interfaces/address.ts
export interface IAddress {
  id?: string;
  street: string;
  number: string;
  district: string;
  complement?: string;
  reference?: string;
  city_id: string;
  state_id: string;
  country: string;
  postal_code: string;
}
