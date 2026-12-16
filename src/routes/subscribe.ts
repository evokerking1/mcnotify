import { Controller, Get, Query } from "@nestjs/common";
import { ChannelType, VariantType } from "../Enums.js";

import { v4 as uuidv4 } from "uuid";

import { DataBase } from "../db.js";

const db = DataBase.prototype.getDb()

@Controller('api/v1/subscribe')
export class SubscribeController {
    @Get('subscribe')
    newSubscription(@Query('url') url: string, @Query('variant') variant?: string, @Query('channel') channel?: string): string {
        const uuid = uuidv4();
        return `{
            "status": "200",
            "uuid": "${uuid}",
            "channel": "${channel || ChannelType.RELEASE.toString()}",
            "variant": "${variant || VariantType.LITE.toString()}"
        }`;
    }
}