import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { v4 as uuidv4 } from "uuid";

export const usersTable = sqliteTable("users_table", {
    id: int().primaryKey({ autoIncrement: true }),
    password: text().notNull(),
    email: text().notNull().unique(),
});
