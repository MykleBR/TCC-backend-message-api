import generalTokenService from '@services/general-token'
import { Request, Response, NextFunction } from 'express'

const create = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { payload, expires_in } = req.body
    const token = generalTokenService.generate(payload, expires_in)
    res.status(200).json({ token })
  } catch (err) {
    next(err)
  }
}

const validate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { token } = req.query
    const result = generalTokenService.verify(token as string)
    res.status(200).json(result)
  } catch (err) {
    next(err)
  }
}

const generalTokenController = {
  create,
  validate,
}

export default generalTokenController
