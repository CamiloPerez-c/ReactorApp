import { IsString, IsEnum, IsOptional } from 'class-validator';
import { AuditLogType } from '@prisma/client';

export class CreateAuditLogDto {
  @IsString()
  tenantId: string;

  @IsEnum(AuditLogType)
  type: AuditLogType;

  @IsOptional()
  @IsString()
  orchestrationId?: string;

  @IsOptional()
  @IsString()
  agentId?: string;

  @IsOptional()
  @IsString()
  userId?: string;

  @IsOptional()
  @IsString()
  hitlTaskId?: string;

  @IsOptional()
  @IsString()
  caseId?: string;

  @IsOptional()
  metadata?: any;

  @IsOptional()
  input?: any;

  @IsOptional()
  output?: any;
}
