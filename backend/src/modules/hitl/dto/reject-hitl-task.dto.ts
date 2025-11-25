import { IsOptional, IsString } from 'class-validator';

export class RejectHitlTaskDto {
  @IsOptional()
  @IsString()
  comment?: string;
}
