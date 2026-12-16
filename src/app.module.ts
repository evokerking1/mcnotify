import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { SubscribeController } from './routes/subscribe.js';
import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/libsql';
import configJson from '../config.json' with { type: 'json' };
import type { Config } from './config/config.js';
import { DatabaseService } from './db.js';

const config = configJson as unknown as Config;

@Module({
  imports: [
    DrizzleModule.forRoot({
      drizzle,
      connection: config.db.sqlite.file,
    }),
  ],
  controllers: [AppController, SubscribeController],
  providers: [AppService, DatabaseService],
})
export class AppModule {}
