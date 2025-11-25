import { IsString, IsOptional } from 'class-validator';

export class N8nWebhookEventDto {
  @IsString()
  tenantId: string;

  @IsOptional()
  @IsString()
  orchestrationId?: string;

  @IsOptional()
  @IsString()
  agentId?: string;

  @IsOptional()
  @IsString()
  caseId?: string;

  @IsString()
  stepType: string; // e.g., "HITL_TASK_CREATED", "AGENT_DECISION", etc.

  @IsOptional()
  payload?: any;
}
