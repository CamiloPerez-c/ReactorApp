import { IsString, IsEnum, IsOptional, IsDateString } from 'class-validator';
import { HitlTaskType } from '@prisma/client';

export class CreateHitlTaskDto {
  @IsOptional()
  @IsString()
  orchestrationId?: string;

  @IsOptional()
  @IsString()
  agentId?: string;

  @IsOptional()
  @IsString()
  caseId?: string;

  @IsEnum(HitlTaskType)
  type: HitlTaskType;

  @IsOptional()
  inputPayload?: any;

  @IsOptional()
  proposedOutput?: any;

  @IsOptional()
  @IsString()
  createdByAgent?: string;

  @IsOptional()
  @IsDateString()
  expiresAt?: string;
}
