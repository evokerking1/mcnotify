import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { SubscribeController } from './routes/subscribe.js';

@Module({
  imports: [],
  controllers: [AppController, SubscribeController],
  providers: [AppService],
})
export class AppModule {}
