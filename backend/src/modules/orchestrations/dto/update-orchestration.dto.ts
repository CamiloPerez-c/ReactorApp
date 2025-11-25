import { IsString, IsEnum, IsOptional } from 'class-validator';
import { EntrypointType, OrchestrationStatus } from '@prisma/client';

export class UpdateOrchestrationDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(OrchestrationStatus)
  status?: OrchestrationStatus;

  @IsOptional()
  @IsEnum(EntrypointType)
  entrypoint?: EntrypointType;

  @IsOptional()
  diagram?: any;

  @IsOptional()
  @IsString()
  n8nWorkflowId?: string;
}
