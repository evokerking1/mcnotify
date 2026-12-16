import 'dotenv/config';
import { drizzle } from 'drizzle-orm/libsql';

const db = drizzle(process.env.SQLITE_DB_FILE_NAME!);
