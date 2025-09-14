import { resolve } from 'path'
import { QueryTypes } from 'sequelize'
import { sequelize } from '../models'
import { api, database } from '../config'
import logger from './logger'

const runMigrations = async () => {
  const { default: Postgrator } = await import('postgrator')

  class cPostgrator extends Postgrator {
    constructor(options) {
      super(options)
    }

    migrateAll = async () => {
      const [currVersion, latestVersion] = await Promise.all([this.getDatabaseVersion(), this.getMaxVersion()])

      logger.log(`Database Migration: ${currVersion} -> ${latestVersion}`)

      if (currVersion != latestVersion) {
        await sequelize.query(`CREATE SCHEMA IF NOT EXISTS ${database.schema}`, { raw: true, type: QueryTypes.RAW })
        await this.migrate(`${latestVersion}`)
      }
    }
  }

  const postgrator = new cPostgrator({
    database: database.database,
    schemaTable: `_db_version`,
    currentSchema: database.schema,
    driver: 'pg',
    execQuery: (query) =>
      sequelize
        .query(`set search_path = ${database.schema},public;\n${query}`, { raw: true, type: QueryTypes.RAW })
        .then(([rows]) => ({ rows })),
    migrationPattern: resolve(__dirname, '../../migrations/scripts/*'),
  })

  postgrator.on('validation-finished', (migration) => logger.log(`Validated: ${migration.name}`))
  postgrator.on('migration-finished', (migration) => logger.log(`Migrated: ${migration.name}`))

  return await postgrator.migrateAll()
}

const postgrator = {
  runMigrations,
}

export default postgrator
