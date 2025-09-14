-- 1. message_template
CREATE TABLE message_template (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  type VARCHAR(20) NOT NULL, -- ENUM: email, whatsapp, sms, push
  subject VARCHAR(255),
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  deleted_at TIMESTAMP
);

-- 2. message
CREATE TABLE message (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  template_id UUID,
  channel VARCHAR(20) NOT NULL, -- ENUM: email, whatsapp, sms, push
  user_id UUID,
  person_id UUID,
  "to" VARCHAR(255) NOT NULL,
  subject VARCHAR(255),
  body TEXT NOT NULL,
  status VARCHAR(20) NOT NULL, -- ENUM: pending, sent, failed
  sent_at TIMESTAMP,
  error TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  deleted_at TIMESTAMP,
  CONSTRAINT fk_message_template FOREIGN KEY (template_id) REFERENCES message_template (id) ON DELETE SET NULL
);

-- 3. communication_log
CREATE TABLE communication_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  message_id UUID NOT NULL,
  payload JSONB NOT NULL,
  response JSONB,
  status VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  deleted_at TIMESTAMP,
  CONSTRAINT fk_log_message FOREIGN KEY (message_id) REFERENCES message (id) ON DELETE CASCADE
);

-- 4. notification
CREATE TABLE notification (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID,
  person_id UUID,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  deleted_at TIMESTAMP
);


-- seed initial templates
INSERT INTO message_template (id, name, type, subject, content)
VALUES
  (uuid_generate_v4(), 'user_invite', 'email', 'Convite para acessar a plataforma',
   '<div>
      <p>Olá <%= name %>,</p>
      <p>Você foi convidado(a) para acessar a plataforma. Clique no link abaixo para concluir seu cadastro:</p>
      <p><a href="<%= link %>">Concluir cadastro</a></p>
      <p>Este link expira em 7 dias.</p>
    </div>'),
  (uuid_generate_v4(), 'forgot_password', 'email', 'Redefinição de senha',
   '<div>
      <p>Olá <%= name %>,</p>
      <p>Recebemos uma solicitação para redefinir sua senha. Use o link abaixo para continuar:</p>
      <p><a href="<%= link %>">Redefinir senha</a></p>
      <p>Se você não solicitou, ignore este e-mail.</p>
    </div>');

-- 5. support_ticket
CREATE TABLE support_ticket (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID,
  person_id UUID,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'open', -- ENUM: open, in_progress, closed
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  deleted_at TIMESTAMP
);


