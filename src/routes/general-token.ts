import generalTokenController from '@controllers/general-token'
import { UserRole } from '@interfaces/user'
import { isAuthenticated } from '@middlewares/is-authenticated'
import { Router } from 'express'

const generalTokenRouter = Router()

generalTokenRouter.use(isAuthenticated)
generalTokenRouter.route('/').post(generalTokenController.create).get(generalTokenController.validate)

export default generalTokenRouter
