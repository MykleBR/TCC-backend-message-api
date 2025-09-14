// backend/src/middlewares/has-role.ts
import { UserRole } from '@interfaces/user'
import { NextFunction, Request, Response } from 'express'

export const hasRole = (roles: Array<UserRole>) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const _hasRole = roles
      .map((role) => req.user?.roles?.includes(role) ?? false)
      .reduce((acc, role) => acc || role, false)
    next(_hasRole ? undefined : { message: 'error.missing_role' })
  }
}
