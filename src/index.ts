// backend/src/index.ts

import './overrides'

import logger from '@lib/logger'
import postgrator from '@lib/postgrator'
import { app, api } from './config'
;(async () => {
  const args = require('yargs').argv
  try {
    await postgrator.runMigrations()
    logger.log('✅ Migração concluída com sucesso.')
  } catch (error) {
    logger.error('❌ Erro durante a migração:')
    console.error(error)
    process.exit(1)
  }

  switch (args.mode?.toLowerCase()) {
    default:
      app.listen(api.port, () => logger.log(`Server running at port ${api.port}`))
  }
})()
