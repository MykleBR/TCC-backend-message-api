// src/models/communication-log.ts
import { DataTypes, Model } from 'sequelize'
import { ICommunicationLog } from '@interfaces/communication-log'
import MessageModel from './message'

export default class CommunicationLogModel extends Model<ICommunicationLog, Omit<ICommunicationLog, 'id'>> {
  declare id?: string
  declare message_id: string
  declare payload: any
  declare response?: any
  declare status: string
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  CommunicationLogModel.init(
    {
      id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
      message_id: { type: DataTypes.UUID, allowNull: false },
      payload: { type: DataTypes.JSONB, allowNull: false },
      response: { type: DataTypes.JSONB },
      status: { type: DataTypes.STRING, allowNull: false }
    },
    {
      sequelize,
      modelName: 'communication_log',
      timestamps: true
    }
  )
  CommunicationLogModel.toQuery = toQuery.bind(CommunicationLogModel, 'communication_log')
}

export const associate = () => {
  CommunicationLogModel.belongsTo(MessageModel, {
    foreignKey: 'message_id',
    as: 'message'
  })
}
