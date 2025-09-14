import svcAuth from '@services/svc-auth/auth'
import { NextFunction, Request, Response } from 'express'

export const isAuthenticated = async (req: Request, res: Response, next: NextFunction) => {
  try {
    req.user = await svcAuth.clarify(req.get('authorization'))
    next(null)
  } catch (err) {
    next(err)
  }
}
