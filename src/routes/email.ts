import emailController from '@controllers/email'
import { isAuthenticated } from '@middlewares/is-authenticated'
import { Router } from 'express'

const emailRouter = Router()

emailRouter.use(isAuthenticated)
emailRouter.route('/').post(emailController.send)

export default emailRouter
