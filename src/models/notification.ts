// src/models/notification.ts
import { DataTypes, Model } from 'sequelize'
import { INotification } from '@interfaces/notification'

export default class NotificationModel extends Model<INotification, Omit<INotification, 'id'>> {
  declare id?: string
  declare user_id?: string
  declare person_id?: string
  declare title: string
  declare description?: string
  declare read: boolean
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  NotificationModel.init(
    {
      id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
      user_id: { type: DataTypes.UUID },
      person_id: { type: DataTypes.UUID },
      title: { type: DataTypes.STRING, allowNull: false },
      description: { type: DataTypes.TEXT },
      read: { type: DataTypes.BOOLEAN, defaultValue: false }
    },
    {
      sequelize,
      modelName: 'notification',
      timestamps: true
    }
  )
  NotificationModel.toQuery = toQuery.bind(NotificationModel, 'notification')
}

export const associate = () => {}
