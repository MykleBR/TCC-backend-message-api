// backend/src/config/express.ts
import Express from 'express'
import { api } from '.'
import { router } from '@routes'
import cookieParser from 'cookie-parser'
import compression from 'compression'
import cors from 'cors'
import helmet from 'helmet'
import logger from '@lib/logger'
import { OAuth2Client } from 'google-auth-library'

const app = Express()

// Exportar o cliente para uso em outros módulos
export const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET)

app.get('/health', (req, res) => res.status(200).json({ status: 'OK' }))

app.use(Express.urlencoded({ extended: true }))
app.use(Express.json())

// app seguro, definindo vários cabeçalhos HTTP
app.use(helmet())
app.use(cookieParser())
app.use(compression())

app.use(Express.static('public'))

// CORS - Cross Origin Resource Sharing (allowlist + preflight)
const allowed = (process.env.CORS_ORIGINS ?? '')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean)

const corsOptions: cors.CorsOptions = {
  origin: (origin, cb) => {
    if (!origin) return cb(null, true)                 // permite curl/postman
    if (allowed.includes(origin)) return cb(null, true)
    return cb(new Error('Not allowed by CORS'))
  },
  credentials: true,
  methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Authorization','Content-Type','X-Requested-With'],
  maxAge: 600,
}

app.options('*', cors(corsOptions)) // preflight
app.use(cors(corsOptions))          // requests normais


app.use(`/message/v1`, router)

app.use((req, res, next) => {
  const err = { message: 'NotFound', status: 404 }
  next(err)
})

app.use((err, req, res, next) => {
  let result: any = { message: err.message || err }

  if (api.env != 'production') result.error = err.error

  logger.warn(new Date().toJSON(), err)

  res.status(err.status ?? 500).send(result)
})

export { app }
