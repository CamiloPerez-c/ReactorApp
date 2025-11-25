import { IsString, IsEnum, IsOptional } from 'class-validator';
import { AgentType, AgentLevel, LlmProfile, AgentStatus } from '@prisma/client';

export class UpdateAgentDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEnum(AgentType)
  type?: AgentType;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(AgentStatus)
  status?: AgentStatus;

  @IsOptional()
  @IsEnum(AgentLevel)
  level?: AgentLevel;

  @IsOptional()
  @IsEnum(LlmProfile)
  llmProfile?: LlmProfile;

  @IsOptional()
  @IsString()
  n8nWorkflowId?: string;

  @IsOptional()
  config?: any;
}
