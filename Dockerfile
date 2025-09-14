FROM node:20.17-alpine

WORKDIR /app

COPY . .

RUN yarn install --production=false

RUN yarn build

# ✅ Correção robusta para copiar os arquivos .sql
RUN mkdir -p dist/migrations/scripts && find migrations/scripts -name '*.sql' -exec cp {} dist/migrations/scripts/ \;

CMD ["yarn", "start"]

EXPOSE 8002
