import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../database/prisma.service';
import { AuditService } from '../audit/audit.service';
import { N8nWebhookEventDto } from './dto/n8n-webhook-event.dto';
import { AuditLogType } from '@prisma/client';

@Injectable()
export class N8nService {
  private readonly logger = new Logger(N8nService.name);
  private readonly n8nBaseUrl: string;
  private readonly n8nApiKey: string;

  constructor(
    private configService: ConfigService,
    private prisma: PrismaService,
    private auditService: AuditService,
  ) {
    this.n8nBaseUrl = this.configService.get<string>('n8n.baseUrl');
    this.n8nApiKey = this.configService.get<string>('n8n.apiKey');
  }

  /**
   * Handle incoming webhook events from n8n
   */
  async handleWebhookEvent(dto: N8nWebhookEventDto) {
    this.logger.log(`Received n8n webhook event: ${dto.stepType} for tenant ${dto.tenantId}`);

    // Process different event types
    switch (dto.stepType) {
      case 'AGENT_DECISION':
        await this.handleAgentDecision(dto);
        break;
      case 'HITL_TASK_CREATED':
        // HITL task creation is handled by HITL service
        break;
      case 'UPDATE_USAGE':
        await this.updateUsage(dto);
        break;
      default:
        this.logger.warn(`Unknown step type: ${dto.stepType}`);
    }

    return { success: true, message: 'Event processed' };
  }

  /**
   * Trigger a workflow in n8n
   */
  async triggerWorkflow(tenantId: string, workflowId: string, payload: any) {
    try {
      const url = `${this.n8nBaseUrl}/webhook/${workflowId}`;

      this.logger.log(`Triggering n8n workflow ${workflowId} for tenant ${tenantId}`);

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-N8N-API-KEY': this.n8nApiKey,
        },
        body: JSON.stringify({
          tenantId,
          ...payload,
        }),
      });

      if (!response.ok) {
        throw new HttpException(
          `Failed to trigger n8n workflow: ${response.statusText}`,
          HttpStatus.BAD_GATEWAY,
        );
      }

      const result = await response.json();
      this.logger.log(`Successfully triggered workflow ${workflowId}`);

      return result;
    } catch (error) {
      this.logger.error(`Error triggering n8n workflow: ${error.message}`, error.stack);
      throw error;
    }
  }

  /**
   * Handle agent decision event
   */
  private async handleAgentDecision(dto: N8nWebhookEventDto) {
    await this.auditService.create({
      tenantId: dto.tenantId,
      type: AuditLogType.AGENT_DECISION,
      orchestrationId: dto.orchestrationId,
      agentId: dto.agentId,
      caseId: dto.caseId,
      metadata: dto.payload?.metadata,
      input: dto.payload?.input,
      output: dto.payload?.output,
    });
  }

  /**
   * Update usage counters
   */
  private async updateUsage(dto: N8nWebhookEventDto) {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const usage = await this.prisma.usageRecord.findFirst({
      where: {
        tenantId: dto.tenantId,
        periodStart: startOfMonth,
      },
    });

    if (usage) {
      await this.prisma.usageRecord.update({
        where: { id: usage.id },
        data: {
          agentExecutions: { increment: dto.payload?.agentExecutions || 0 },
          llmTokensUsed: { increment: dto.payload?.llmTokensUsed || 0 },
          voiceMinutes: { increment: dto.payload?.voiceMinutes || 0 },
          hitlTasksCreated: { increment: dto.payload?.hitlTasksCreated || 0 },
        },
      });
    } else {
      await this.prisma.usageRecord.create({
        data: {
          tenantId: dto.tenantId,
          periodStart: startOfMonth,
          periodEnd: endOfMonth,
          agentExecutions: dto.payload?.agentExecutions || 0,
          llmTokensUsed: dto.payload?.llmTokensUsed || 0,
          voiceMinutes: dto.payload?.voiceMinutes || 0,
          hitlTasksCreated: dto.payload?.hitlTasksCreated || 0,
        },
      });
    }
  }
}
