import { NextFunction, Request, Response } from 'express'
import svcAuth from '@services/svc-auth/auth'

export const decodeUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authorization = req.get('authorization')
    if (!authorization) {
      return res.status(401).json({ error: 'Unauthorized: Missing token' })
    }

    req.user = await svcAuth.clarify(authorization)
    next()
  } catch (err) {
    console.error('Failed to clarify user:', err)
    return res.status(401).json({ error: 'Unauthorized: Invalid token' })
  }
}
