import { MessageTemplateModel, MessageModel, CommunicationLogModel } from '@models'
import { MessageChannel, MessageStatus } from '@interfaces/message'
import { MessageTemplateType } from '@interfaces/message-template'
import ejs from 'ejs'
import logger from '@lib/logger'
import nodemailer from 'nodemailer'

type SendEmailPayload = {
  to?: string
  email?: string
  template_name?: string
  subject?: string
  body?: string
  link?: string
  [key: string]: any
}

const createTransporter = () => {
  const host = process.env.SMTP_HOST
  const port = parseInt(process.env.SMTP_PORT || '587', 10)
  const secure = process.env.SMTP_SECURE === 'true' || port === 465
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASSWORD

  if (!host || !user || !pass) throw new Error('SMTP não configurado (SMTP_HOST/SMTP_USER/SMTP_PASSWORD)')

  return nodemailer.createTransport({ host, port, secure, auth: { user, pass } })
}

const resolveRecipient = (payload: SendEmailPayload): string => {
  const recipient = payload.to || payload.email
  if (!recipient) throw new Error('Campo to/email é obrigatório')
  return recipient
}

const renderFromTemplate = async (templateName: string, data: Record<string, any>) => {
  const template = await MessageTemplateModel.findOne({
    where: { name: templateName, type: MessageTemplateType.EMAIL },
  })

  if (!template) throw new Error(`Template não encontrado: ${templateName}`)

  const subject = template.subject ? ejs.render(template.subject, data) : undefined
  const html = ejs.render(template.content, data)

  return { subject, html, template_id: template.id }
}

const deliverWithSMTP = async (to: string, subject: string | undefined, html: string) => {
  const user = process.env.SMTP_USER
  const from = process.env.EMAIL_SENDER || user
  if (!from) throw new Error('Remetente não configurado (EMAIL_SENDER ou SMTP_USER)')

  const transporter = createTransporter()
  const info = await transporter.sendMail({ from, to, subject: subject || '', html })
  return { messageId: info.messageId, accepted: info.accepted, rejected: info.rejected, response: info.response }
}

const send = async (data: SendEmailPayload) => {
  const to = resolveRecipient(data)
  const templateName = data.template_name || 'user_invite'

  let subject = data.subject
  let html = data.body
  let template_id: string | undefined

  if (!html) {
    const rendered = await renderFromTemplate(templateName, data)
    subject = subject ?? rendered.subject
    html = rendered.html
    template_id = rendered.template_id
  }

  if (!html) throw new Error('Corpo do e-mail não definido')

  const createPayload: any = {
    channel: MessageChannel.EMAIL,
    to,
    body: html,
    status: MessageStatus.PENDING,
  }

  if (template_id) createPayload.template_id = template_id
  if (subject) createPayload.subject = subject

  const message = await MessageModel.create(createPayload)

  try {
    const response = await deliverWithSMTP(to, subject, html)

    await Promise.all([
      CommunicationLogModel.create({
        message_id: message.id!,
        payload: data,
        response,
        status: 'sent',
      }),
      message.update({ status: MessageStatus.SENT, sent_at: new Date() }),
    ])

    return { id: message.id, status: MessageStatus.SENT }
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err)
    logger.error(error)

    await Promise.all([
      CommunicationLogModel.create({
        message_id: message.id!,
        payload: data,
        response: { error },
        status: 'failed',
      }),
      message.update({ status: MessageStatus.FAILED, error }),
    ])

    return { id: message.id, status: MessageStatus.FAILED, error }
  }
}

const emailService = { send }

export default emailService
