import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

import configJson from './config.json' with { type: 'json' };
import type { Config } from './src/config/config.js';

const config = configJson as unknown as Config;

export default defineConfig({
    out: './drizzle',
    schema: './src/db/schema.ts',
    dialect: 'sqlite',
    dbCredentials: {
        url: config.db.sqlite.file,
    },
});
