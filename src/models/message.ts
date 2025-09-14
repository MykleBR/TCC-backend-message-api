// src/models/message.ts
import { DataTypes, Model } from 'sequelize'
import { IMessage, MessageChannel, MessageStatus } from '@interfaces/message'
import MessageTemplateModel from './message-template'

export default class MessageModel extends Model<IMessage, Omit<IMessage, 'id'>> {
  declare id?: string
  declare template_id?: string
  declare channel: MessageChannel
  declare user_id?: string
  declare person_id?: string
  declare to: string
  declare subject?: string
  declare body: string
  declare status: MessageStatus
  declare sent_at?: Date
  declare error?: string
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  MessageModel.init(
    {
      id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
      template_id: { type: DataTypes.UUID },
      channel: { type: DataTypes.ENUM(...Object.values(MessageChannel)), allowNull: false },
      user_id: { type: DataTypes.UUID },
      person_id: { type: DataTypes.UUID },
      to: { type: DataTypes.STRING, allowNull: false },
      subject: { type: DataTypes.STRING },
      body: { type: DataTypes.TEXT, allowNull: false },
      status: { type: DataTypes.ENUM(...Object.values(MessageStatus)), allowNull: false },
      sent_at: { type: DataTypes.DATE },
      error: { type: DataTypes.TEXT }
    },
    {
      sequelize,
      modelName: 'message',
      timestamps: true
    }
  )
  MessageModel.toQuery = toQuery.bind(MessageModel, 'message')
}

export const associate = () => {
  MessageModel.belongsTo(MessageTemplateModel, {
    foreignKey: 'template_id',
    as: 'template'
  })
}
