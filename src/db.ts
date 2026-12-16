
import { drizzle } from 'drizzle-orm/libsql';

import configJson from '../config.json' with { type: 'json' };
import type { Config } from './config/config.js';

const config = configJson as unknown as Config;

const db = drizzle(config.db.sqlite.file);

export class DataBase {
    getDb() {
        return db;
    }
}