//region NestJs imports
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

import configJson from '../config.json' with { type: 'json' };
import type { Config } from './config/config.js';

const config = configJson as unknown as Config;

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(config.web.port ?? 3000);
}
await bootstrap();
