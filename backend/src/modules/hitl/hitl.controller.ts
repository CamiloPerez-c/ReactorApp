import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { HitlService } from './hitl.service';
import { CreateHitlTaskDto } from './dto/create-hitl-task.dto';
import { ApproveHitlTaskDto } from './dto/approve-hitl-task.dto';
import { RejectHitlTaskDto } from './dto/reject-hitl-task.dto';
import { TenantId } from '../../common/decorators/tenant.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { HitlTaskStatus, HitlTaskType } from '@prisma/client';

@Controller('api/v1/hitl/tasks')
@UseGuards(JwtAuthGuard)
export class HitlController {
  constructor(private hitlService: HitlService) {}

  @Get()
  async findAll(
    @TenantId() tenantId: string,
    @Query('status') status?: HitlTaskStatus,
    @Query('type') type?: HitlTaskType,
    @Query('agentId') agentId?: string,
    @Query('caseId') caseId?: string,
    @Query('createdFrom') createdFrom?: string,
    @Query('createdTo') createdTo?: string,
  ) {
    return this.hitlService.findAll(tenantId, {
      status,
      type,
      agentId,
      caseId,
      createdFrom: createdFrom ? new Date(createdFrom) : undefined,
      createdTo: createdTo ? new Date(createdTo) : undefined,
    });
  }

  @Get(':id')
  async findOne(@TenantId() tenantId: string, @Param('id') taskId: string) {
    return this.hitlService.findOne(tenantId, taskId);
  }

  @Post()
  async create(@TenantId() tenantId: string, @Body() dto: CreateHitlTaskDto) {
    return this.hitlService.create(tenantId, dto);
  }

  @Post(':id/approve')
  async approve(
    @TenantId() tenantId: string,
    @Param('id') taskId: string,
    @CurrentUser('userId') userId: string,
    @Body() dto: ApproveHitlTaskDto,
  ) {
    return this.hitlService.approve(tenantId, taskId, userId, dto);
  }

  @Post(':id/reject')
  async reject(
    @TenantId() tenantId: string,
    @Param('id') taskId: string,
    @CurrentUser('userId') userId: string,
    @Body() dto: RejectHitlTaskDto,
  ) {
    return this.hitlService.reject(tenantId, taskId, userId, dto);
  }
}
