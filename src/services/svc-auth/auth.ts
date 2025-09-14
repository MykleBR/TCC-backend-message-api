// src/services/svc-auth/auth.ts
import { services } from '@config'
import axios from 'axios'

const clarify = async (authorization?: string) => {
  if (!authorization) throw new Error('auth.error.missing_token')
  return axios.get(`${services.auth}/auth/clarify`, { headers: { authorization } }).then(({ data }) => data)
}

const svcAuth = {
  clarify,
}

export default svcAuth
