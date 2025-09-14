// src/models/message-template.ts
import { DataTypes, Model } from 'sequelize'
import { IMessageTemplate, MessageTemplateType } from '@interfaces/message-template'

export default class MessageTemplateModel extends Model<IMessageTemplate, Omit<IMessageTemplate, 'id'>> {
  declare id?: string
  declare name: string
  declare type: MessageTemplateType
  declare subject?: string
  declare content: string
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  MessageTemplateModel.init(
    {
      id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
      name: { type: DataTypes.STRING, allowNull: false },
      type: { type: DataTypes.ENUM(...Object.values(MessageTemplateType)), allowNull: false },
      subject: { type: DataTypes.STRING },
      content: { type: DataTypes.TEXT, allowNull: false }
    },
    {
      sequelize,
      modelName: 'message_template',
      timestamps: false
    }
  )
  MessageTemplateModel.toQuery = toQuery.bind(MessageTemplateModel, 'message_template')
}

export const associate = () => {}
