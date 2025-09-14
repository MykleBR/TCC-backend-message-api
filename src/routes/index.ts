// backend/src/routes/index.ts
import { Router } from 'express'
import generalTokenRouter from './general-token'
import emailRouter from './email'

const router = Router()

router.use('/general-tokens', generalTokenRouter)
router.use('/email', emailRouter)


export { router }
