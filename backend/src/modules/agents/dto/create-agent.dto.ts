import { IsString, IsEnum, IsOptional } from 'class-validator';
import { AgentType, AgentLevel, LlmProfile } from '@prisma/client';

export class CreateAgentDto {
  @IsString()
  name: string;

  @IsEnum(AgentType)
  type: AgentType;

  @IsOptional()
  @IsString()
  description?: string;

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
