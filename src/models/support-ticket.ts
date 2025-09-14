// src/models/support-ticket.ts
import { DataTypes, Model } from 'sequelize'
import { ISupportTicket, SupportTicketStatus } from '@interfaces/support-ticket'

export default class SupportTicketModel extends Model<ISupportTicket, Omit<ISupportTicket, 'id'>> {
  declare id?: string
  declare user_id?: string
  declare person_id?: string
  declare subject: string
  declare message: string
  declare status: SupportTicketStatus
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  SupportTicketModel.init(
    {
      id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
      user_id: { type: DataTypes.UUID },
      person_id: { type: DataTypes.UUID },
      subject: { type: DataTypes.STRING, allowNull: false },
      message: { type: DataTypes.TEXT, allowNull: false },
      status: { type: DataTypes.ENUM(...Object.values(SupportTicketStatus)), defaultValue: SupportTicketStatus.OPEN }
    },
    {
      sequelize,
      modelName: 'support_ticket',
      timestamps: true
    }
  )
  SupportTicketModel.toQuery = toQuery.bind(SupportTicketModel, 'support_ticket')
}

export const associate = () => {}
