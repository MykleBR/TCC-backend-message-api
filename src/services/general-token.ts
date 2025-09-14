import { api } from '@config'
import { IJwtPayload } from '@interfaces/jwt-payload'
import { sign, verify as _verify } from 'jsonwebtoken'

const jwt_password = `qwerty${api.jwt_secret}`

const generate = (payload: any, expires_in = '1d') => {
  return sign(payload, jwt_password, { expiresIn: expires_in })
}

const verify = (token: string) => {
  return _verify(token, jwt_password) as IJwtPayload
}

const generalTokenService = {
  generate,
  verify,
}

export default generalTokenService
