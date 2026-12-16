import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { v4 as uuidv4 } from "uuid";

export const webhooksTable = sqliteTable("webhooks_table", {
    id: text().primaryKey().default(uuidv4()),
    url: text().notNull(),
    lastSeen: int().notNull().default(0),
});