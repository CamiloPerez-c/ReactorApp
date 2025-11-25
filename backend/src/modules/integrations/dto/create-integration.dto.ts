import { IsString, IsEnum, IsOptional } from 'class-validator';
import { IntegrationType } from '@prisma/client';

export class CreateIntegrationDto {
  @IsEnum(IntegrationType)
  type: IntegrationType;

  @IsString()
  displayName: string;

  @IsOptional()
  config?: any;

  @IsOptional()
  auth?: any;
}
