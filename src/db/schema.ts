import { int, sqliteTable, text } from 'drizzle-orm/sqlite-core';

import { ChannelType, VariantType } from '../enums.js';

import { v4 as uuidv4 } from 'uuid';

export const webhooksTable = sqliteTable('webhooks_table', {
  id: text()
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  url: text().notNull(),
  lastSeen: int().notNull().default(0),
  variantType: text().notNull().default(VariantType.LITE),
  channelType: text().notNull().default(ChannelType.ALL),
});
