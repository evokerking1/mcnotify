/**
 * Note, this file was mostly generated with AI, provides type declarations and autocomplete for
 * the config file, to use 
 * 
 * import * as configJson from '../config.json';
  *import {Config, ManagementBackend} from './config.d';
  *const { discord, ae2, management } = configJson as unknown as Config;
 */


export interface PostgresConfig {
  //TODO: Add postgres support
}

export interface SqliteConfig {
  file: string
}

export interface WebConfig {
  port: number
}

export interface dbConfig {
  backend: DbBackend,
  postgres: PostgresConfig,
  sqlite: SqliteConfig
}

export interface queueConfig {
  url: String,
  username: String,
  password: String
}

export interface Config {
  db: dbConfig,
  web: WebConfig,
  queue: queueConfig
}

export enum DbBackend {
  SQLITE = "sqlite",
  POSTGRES = "postgres"
}

declare module "../config.json" {
  const value: import("./config.d").Config;
  export const dbConfig: import("./config.d").dbConfig;
  export const webConfig: import("./config.d").WebConfig;
  export const queueConfig: import("./config.d").queueConfig

  export default value;
}

