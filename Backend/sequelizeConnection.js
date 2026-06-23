import { Sequelize } from '@sequelize/core';
import { PostgresDialect } from '@sequelize/postgres';

export const sequelize = new Sequelize({
  dialect: PostgresDialect,
  database: 'crud_db',
  user: 'postgres',
  password: 'postgres',
  host: 'localhost',
  port: 8000,
  clientMinMessages: 'warning',
  logging: console.log
});

