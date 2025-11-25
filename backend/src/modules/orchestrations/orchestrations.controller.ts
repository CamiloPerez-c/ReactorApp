import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { OrchestrationsService } from './orchestrations.service';
import { CreateOrchestrationDto } from './dto/create-orchestration.dto';
import { UpdateOrchestrationDto } from './dto/update-orchestration.dto';
import { TenantId } from '../../common/decorators/tenant.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { OrchestrationStatus } from '@prisma/client';

@Controller('api/v1/orchestrations')
@UseGuards(JwtAuthGuard)
export class OrchestrationsController {
  constructor(private orchestrationsService: OrchestrationsService) {}

  @Get()
  async findAll(@TenantId() tenantId: string, @Query('status') status?: OrchestrationStatus) {
    return this.orchestrationsService.findAll(tenantId, status);
  }

  @Get(':id')
  async findOne(@TenantId() tenantId: string, @Param('id') orchestrationId: string) {
    return this.orchestrationsService.findOne(tenantId, orchestrationId);
  }

  @Post()
  async create(
    @TenantId() tenantId: string,
    @CurrentUser('userId') userId: string,
    @Body() dto: CreateOrchestrationDto,
  ) {
    return this.orchestrationsService.create(tenantId, userId, dto);
  }

  @Patch(':id')
  async update(
    @TenantId() tenantId: string,
    @Param('id') orchestrationId: string,
    @Body() dto: UpdateOrchestrationDto,
  ) {
    return this.orchestrationsService.update(tenantId, orchestrationId, dto);
  }

  @Delete(':id')
  async remove(@TenantId() tenantId: string, @Param('id') orchestrationId: string) {
    return this.orchestrationsService.remove(tenantId, orchestrationId);
  }

  @Post(':id/activate')
  async activate(@TenantId() tenantId: string, @Param('id') orchestrationId: string) {
    return this.orchestrationsService.activate(tenantId, orchestrationId);
  }

  @Post(':id/deactivate')
  async deactivate(@TenantId() tenantId: string, @Param('id') orchestrationId: string) {
    return this.orchestrationsService.deactivate(tenantId, orchestrationId);
  }
}
