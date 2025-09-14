📘 Documentação — message-api (Comunicação e Notificações)

🧭 Objetivo
A `message-api` é responsável por centralizar o envio de mensagens e notificações internas ou externas através dos seguintes canais:

* 📧 E-mail
* 💬 WhatsApp
* 📱 Push notification
* 📲 SMS

Ela também mantém templates reutilizáveis, histórico de envios, notificações internas e chamados de suporte.

🧱 Entidades e Modelos

📩 **MessageTemplate**
Templates reutilizáveis de conteúdo com placeholders dinâmicos.

| Campo   | Tipo   | Descrição                                        |
| ------- | ------ | ------------------------------------------------ |
| name    | string | Nome identificador do template                   |
| type    | enum   | email, whatsapp, sms, push                       |
| subject | string | Assunto (aplicável a e-mails)                    |
| content | text   | Corpo da mensagem com variáveis (ex: `{{name}}`) |

📤 **Message**
Mensagem enviada a um destinatário, usando ou não um `template_id`.

| Campo        | Tipo   | Descrição                           |
| ------------ | ------ | ----------------------------------- |
| template\_id | UUID   | FK opcional para MessageTemplate    |
| channel      | enum   | email, whatsapp, sms, push          |
| user\_id     | UUID   | Enviada por qual usuário (auth-api) |
| person\_id   | UUID   | Destinada a qual pessoa (core-api)  |
| to           | string | Destinatário (e-mail, número, etc)  |
| subject      | string | Assunto, se não usar template       |
| body         | text   | Mensagem final a ser enviada        |
| status       | enum   | pending, sent, failed               |
| sent\_at     | Date   | Quando foi enviada                  |
| error        | string | Erros de envio, se houver           |

🔗 `belongsTo`: MessageTemplate

🧾 **CommunicationLog**
Log de envio de uma mensagem, contendo os dados enviados e a resposta recebida da API do canal.

| Campo       | Tipo   | Descrição                          |
| ----------- | ------ | ---------------------------------- |
| message\_id | UUID   | FK para Message                    |
| payload     | JSONB  | Dados enviados à API externa       |
| response    | JSONB  | Resposta do canal externo          |
| status      | string | Status textual (ex: success, fail) |

🔗 `belongsTo`: Message

🔔 **Notification**
Notificação interna exibida para o usuário ou pessoa (pode ser aluno, responsável, etc).

| Campo       | Tipo    | Descrição                             |
| ----------- | ------- | ------------------------------------- |
| user\_id    | UUID    | Relacionada ao usuário do sistema     |
| person\_id  | UUID    | Alternativa ao user\_id, para pessoas |
| title       | string  | Título da notificação                 |
| description | string  | Descrição (detalhes do alerta)        |
| read        | boolean | Se foi visualizada                    |

🛠️ **SupportTicket**
Chamados de suporte abertos por usuários ou pessoas do sistema.

| Campo      | Tipo   | Descrição                              |
| ---------- | ------ | -------------------------------------- |
| user\_id   | UUID   | Usuário que abriu o chamado (opcional) |
| person\_id | UUID   | Ou pessoa (ex: pai, aluno, professor)  |
| subject    | string | Assunto do chamado                     |
| message    | string | Corpo do chamado ou dúvida             |
| status     | enum   | open, in\_progress, closed             |

🔗 Relacionamentos

| Origem           | Relacionamento | Destino                |
| ---------------- | -------------- | ---------------------- |
| Message          | belongsTo      | MessageTemplate        |
| CommunicationLog | belongsTo      | Message                |
| Notification     | referência     | user\_id ou person\_id |
| SupportTicket    | referência     | user\_id ou person\_id |

🧩 Observações Técnicas

* Mensagens podem ser baseadas em templates (`template_id`) ou personalizadas (`subject`, `body`).
* Suporta múltiplos canais via enum `MessageChannel`, com possibilidade de extensão futura.
* `CommunicationLog` permite rastreabilidade completa, útil para debugging com provedores externos.
* `Notification` foi projetada para alertas internos não transacionais (como "novo boletim").
* `SupportTicket` permite o atendimento e acompanhamento de chamados em múltiplos contextos.
