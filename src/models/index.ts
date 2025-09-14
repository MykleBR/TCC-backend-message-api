import { DataTypes, Sequelize, Transaction } from 'sequelize'
import { api, database } from '../config'
import { initToQuery } from '@services/query'
import clsService from '@services/cls'
import CommunicationLogModel, * as communicationLog from './communication-log'
import MessageModel, * as message from './message'
import MessageTemplateModel, * as messageTemplate from './message-template'
import SupportTicketModel, * as supportTicket from './support-ticket'
import NotificationModel, * as notification from './notification'
import logger from '@lib/logger'
import { Request } from 'express'
import { randomUUID } from 'crypto'

const namespace = clsService.getNamespace()

Sequelize.useCLS(namespace)

const sequelize = new Sequelize({
  dialect: 'postgres',

  database: database.database,
  host: database.host,
  port: database.port,
  username: database.username,
  password: database.password,
  logging: api.env == 'development' ? logger.log : false,
  schema: database.schema,

  define: {
    freezeTableName: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
    schema: database.schema,
  },

  dialectOptions: database.ssl
    ? {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      }
    }
    : {
      ssl: false,
    },
})

export const startTransaction = (req: Request, callback: (t: Transaction) => Promise<void>) => {
  const transaction_id = req.get('__transaction') ?? randomUUID()

  return sequelize.transaction(async (t) => {
    clsService.setValue('user', req.user)
    clsService.setValue('__transaction', transaction_id)

    await callback(t)
  })
}
export const getTransaction = () => namespace.get(`transaction`)
export const afterCommit = (cb: (t?) => void) => {
  getTransaction().afterCommit(cb)
}

export { sequelize, Sequelize }
;(async () => {
  const models = [
    communicationLog,
    message,
    messageTemplate,
    supportTicket,
    notification
  ]

  const toQuery = initToQuery(sequelize)

  for (const { init } of models) {
    init(sequelize, toQuery)
  }

  for (const { associate } of models) {
    associate()
  }
})()

export {
  CommunicationLogModel,
  MessageModel,
  MessageTemplateModel,
  SupportTicketModel,
  NotificationModel
}
