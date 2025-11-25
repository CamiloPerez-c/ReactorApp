import { IsString, IsEnum, IsOptional } from 'class-validator';
import { EntrypointType } from '@prisma/client';

export class CreateOrchestrationDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(EntrypointType)
  entrypoint: EntrypointType;

  @IsOptional()
  diagram?: any;

  @IsOptional()
  @IsString()
  n8nWorkflowId?: string;
}
