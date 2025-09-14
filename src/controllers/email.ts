import emailService from '@services/email'
import { Request, Response, NextFunction } from 'express'

const send = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await emailService.send(req.body)
    res.status(200).json(response)
  } catch (err) {
    next(err)
  }
}

const emailController = {
  send
}

export default emailController
