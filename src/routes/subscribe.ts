import { Controller, Get, Query } from "@nestjs/common";

@Controller('subscribe')
export class SubscribeController {
    @Get()
    findAll(@Query('breed') breed?: string) {
        return `Returns all cats${breed ? ` of breed ${breed}` : ''}`;
    }
}