import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AgentsService } from './agents.service';
import { CreateAgentDto } from './dto/create-agent.dto';
import { UpdateAgentDto } from './dto/update-agent.dto';
import { TenantId } from '../../common/decorators/tenant.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AgentStatus, AgentType, AgentLevel } from '@prisma/client';

@Controller('api/v1/agents')
@UseGuards(JwtAuthGuard)
export class AgentsController {
  constructor(private agentsService: AgentsService) {}

  @Get()
  async findAll(
    @TenantId() tenantId: string,
    @Query('status') status?: AgentStatus,
    @Query('type') type?: AgentType,
    @Query('level') level?: AgentLevel,
  ) {
    return this.agentsService.findAll(tenantId, { status, type, level });
  }

  @Get(':id')
  async findOne(@TenantId() tenantId: string, @Param('id') agentId: string) {
    return this.agentsService.findOne(tenantId, agentId);
  }

  @Post()
  async create(
    @TenantId() tenantId: string,
    @CurrentUser('userId') userId: string,
    @Body() dto: CreateAgentDto,
  ) {
    return this.agentsService.create(tenantId, userId, dto);
  }

  @Patch(':id')
  async update(
    @TenantId() tenantId: string,
    @Param('id') agentId: string,
    @Body() dto: UpdateAgentDto,
  ) {
    return this.agentsService.update(tenantId, agentId, dto);
  }

  @Delete(':id')
  async remove(@TenantId() tenantId: string, @Param('id') agentId: string) {
    return this.agentsService.remove(tenantId, agentId);
  }

  @Post(':id/activate')
  async activate(@TenantId() tenantId: string, @Param('id') agentId: string) {
    return this.agentsService.activate(tenantId, agentId);
  }

  @Post(':id/deactivate')
  async deactivate(@TenantId() tenantId: string, @Param('id') agentId: string) {
    return this.agentsService.deactivate(tenantId, agentId);
  }
}
