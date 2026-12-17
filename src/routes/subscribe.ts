import {
  BadRequestException,
  Controller,
  Get,
  NotFoundException,
  Query,
} from '@nestjs/common';
import { ChannelType, VariantType } from '../Enums.js';
import { DatabaseService } from '../db.js';

@Controller('api/v1/subscribe')
export class SubscribeController {
  constructor(private readonly database: DatabaseService) {}

  @Get(['subscribe', 'new'])
  async newSubscription(
    @Query('url') url?: string,
    @Query('webhook') webhookUrl?: string,
    @Query('variant') variant?: string,
    @Query('channel') channel?: string,
  ) {
    const subscriptionUrl = url ?? webhookUrl;
    if (!subscriptionUrl?.trim()) {
      throw new BadRequestException('A webhook URL is required');
    }

    const selectedVariant =
      variant === undefined
        ? VariantType.LITE
        : Object.values(VariantType).find((value) => value === variant);
    if (selectedVariant === undefined) {
      throw new BadRequestException('Invalid webhook variant');
    }

    const selectedChannel =
      channel === undefined
        ? ChannelType.RELEASE
        : Object.values(ChannelType).find((value) => value === channel);
    if (selectedChannel === undefined) {
      throw new BadRequestException('Invalid webhook channel');
    }

    const subscription = await this.database.createWebhook(
      subscriptionUrl,
      selectedVariant,
      selectedChannel,
    );

    return {
      status: '200',
      uuid: subscription.id,
      channel: subscription.channelType,
      variant: subscription.variantType,
    };
  }

  @Get('ping')
  async ping(@Query('uuid') uuid?: string) {
    if (!uuid) {
      throw new BadRequestException('A subscription UUID is required');
    }

    if (!(await this.database.updateLastSeen(uuid))) {
      throw new NotFoundException('Subscription not found, did you properly send the uuid??');
    }

    return { status: '200', uuid };
  }

  @Get(['unsubscribe', 'delete'])
  async unsubscribe(@Query('uuid') uuid?: string) {
    if (!uuid) {
      throw new BadRequestException('A subscription UUID is required');
    }

    if (!(await this.database.deleteWebhook(uuid))) {
      throw new NotFoundException('Subscription not found');
    }

    return { status: '200', uuid };
  }
}
