import { IsOptional, IsString } from 'class-validator';

export class ApproveHitlTaskDto {
  @IsOptional()
  approvedOutput?: any;

  @IsOptional()
  @IsString()
  comment?: string;
}
