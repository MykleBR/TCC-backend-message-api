import { api } from '@config'
import { UserRole } from '@interfaces/user'
import axios from 'axios'
import { NextFunction, Request, Response } from 'express'

export const checkCaptcha = async (req: Request, res: Response, next: NextFunction) => {
  const captcha = req.body.captcha
  try {
    if (req.body.role == UserRole.SERVICE) {
      return next()
    }

    if (!captcha) {
      return next({ message: 'auth.error.no_captcha', status: 401 })
    }
    const { data } = await axios.post('https://www.google.com/recaptcha/api/siteverify', null, {
      params: {
        secret: api.captcha_key,
        response: captcha,
      },
    })

    if (!data.success) {
      return next({ message: 'auth.error.captcha_invalid', status: 401 })
    }

    next()
  } catch (error) {
    console.error('Erro ao verificar o captcha:', error)
    return next({ message: 'auth.error.captcha_verification_error', status: 500 })
  }
}
