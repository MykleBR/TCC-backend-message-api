import { configDotenv } from 'dotenv'

configDotenv({ override: true })

export const api = {
  env: process.env.ENVIRONMENT ?? 'development',
  name: 'message',
  port: process.env.PORT || 8000,
  jwt_secret: process.env.SECRET!,
  username: process.env.SERVICE_USERNAME,
  password: process.env.SERVICE_PASSWORD,
  captcha_key: process.env.CAPTCHA_KEY,
}

export const database = {
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_DATABASE,
  schema: process.env.DB_SCHEMA ?? api.name,
  host: process.env.DB_HOST,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  ssl: process.env.DB_SSL == 'true',
}

export const services = {
  auth: process.env.AUTH_URL,
  core: process.env.CORE_URL,
}

export const googleApi = {
  key: process.env.GOOGLE_API_KEY,
}

export const aws = {
  region: process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION,
  sesSender: process.env.AWS_SES_SENDER || process.env.EMAIL_SENDER,
}