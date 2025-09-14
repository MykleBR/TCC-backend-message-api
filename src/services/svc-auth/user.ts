// src/services/svc-auth/user.ts
import { services } from '@config'
import authRequest from '@lib/auth-request'

const getCompanies = (user): Promise<Array<any>> => {
  return authRequest.get<Array<any>>(`${services.auth}/users/${user.id_user}/companies`).then(({ data }) => data)
}

const getCompany = (user, id: string, params = {}): Promise<any> => {
  return authRequest
    .get<any>(`${services.auth}/users/${user.id_user}/companies/${id}`, { params })
    .then(({ data }) => data)
}

const svcUser = {
  getCompanies,
  getCompany,
}

export default svcUser
