import {
  Controller,
  Post,
  Body,
  Headers,
  UnauthorizedException,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { N8nService } from './n8n.service';
import { N8nWebhookEventDto } from './dto/n8n-webhook-event.dto';
import { Public } from '../../common/decorators/public.decorator';

@Controller('api/v1/n8n')
export class N8nController {
  constructor(
    private n8nService: N8nService,
    private configService: ConfigService,
  ) {}

  @Public()
  @Post('hooks/event')
  @HttpCode(HttpStatus.OK)
  async handleWebhook(
    @Headers('x-n8n-webhook-secret') webhookSecret: string,
    @Body() dto: N8nWebhookEventDto,
  ) {
    // Verify webhook secret
    const expectedSecret = this.configService.get<string>('n8n.webhookSecret');

    if (webhookSecret !== expectedSecret) {
      throw new UnauthorizedException('Invalid webhook secret');
    }

    return this.n8nService.handleWebhookEvent(dto);
  }
}
