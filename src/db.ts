import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq, sql } from 'drizzle-orm';
import type { LibSQLDatabase } from 'drizzle-orm/libsql';
import { ChannelType, VariantType } from './enums.js';
import { webhooksTable } from './db/schema.js';

type Webhook = typeof webhooksTable.$inferSelect;

@Injectable()
export class DatabaseService implements OnModuleInit {
  constructor(
    @InjectDrizzle()
    private readonly db: LibSQLDatabase,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.db.run(
      sql.raw(`
      CREATE TABLE IF NOT EXISTS "webhooks_table" (
        "id" text PRIMARY KEY NOT NULL,
        "url" text NOT NULL,
        "lastSeen" integer DEFAULT 0 NOT NULL,
        "variantType" text DEFAULT 'lite' NOT NULL,
        "channelType" text DEFAULT 'all' NOT NULL
      )
    `),
    );
  }

  async createWebhook(
    url: string,
    variantType: VariantType,
    channelType: ChannelType,
  ): Promise<Webhook> {
    const [webhook] = await this.db
      .insert(webhooksTable)
      .values({ url, variantType, channelType })
      .returning();

    if (!webhook) {
      throw new Error('Failed to create webhook subscription');
    }

    return webhook;
  }

  async updateLastSeen(id: string): Promise<boolean> {
    const updated = await this.db
      .update(webhooksTable)
      .set({ lastSeen: Math.floor(Date.now() / 1000) })
      .where(eq(webhooksTable.id, id))
      .returning({ id: webhooksTable.id });

    return updated.length > 0;
  }

  async deleteWebhook(id: string): Promise<boolean> {
    const deleted = await this.db
      .delete(webhooksTable)
      .where(eq(webhooksTable.id, id))
      .returning({ id: webhooksTable.id });

    return deleted.length > 0;
  }
}
