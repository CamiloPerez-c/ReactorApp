import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateAgentDto } from './dto/create-agent.dto';
import { UpdateAgentDto } from './dto/update-agent.dto';
import { AgentStatus, AgentType, AgentLevel } from '@prisma/client';

@Injectable()
export class AgentsService {
  constructor(private prisma: PrismaService) {}

  async findAll(
    tenantId: string,
    filters?: {
      status?: AgentStatus;
      type?: AgentType;
      level?: AgentLevel;
    },
  ) {
    return this.prisma.agent.findMany({
      where: {
        tenantId,
        ...(filters?.status && { status: filters.status }),
        ...(filters?.type && { type: filters.type }),
        ...(filters?.level && { level: filters.level }),
      },
      select: {
        id: true,
        name: true,
        type: true,
        description: true,
        status: true,
        level: true,
        llmProfile: true,
        n8nWorkflowId: true,
        config: true,
        createdBy: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(tenantId: string, agentId: string) {
    const agent = await this.prisma.agent.findFirst({
      where: { id: agentId, tenantId },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!agent) {
      throw new NotFoundException('Agent not found');
    }

    return agent;
  }

  async create(tenantId: string, userId: string, dto: CreateAgentDto) {
    return this.prisma.agent.create({
      data: {
        ...dto,
        tenantId,
        createdBy: userId,
      },
      select: {
        id: true,
        name: true,
        type: true,
        description: true,
        status: true,
        level: true,
        llmProfile: true,
        n8nWorkflowId: true,
        config: true,
        createdAt: true,
      },
    });
  }

  async update(tenantId: string, agentId: string, dto: UpdateAgentDto) {
    // Verify agent belongs to tenant
    await this.findOne(tenantId, agentId);

    return this.prisma.agent.update({
      where: { id: agentId },
      data: dto,
      select: {
        id: true,
        name: true,
        type: true,
        description: true,
        status: true,
        level: true,
        llmProfile: true,
        n8nWorkflowId: true,
        config: true,
        updatedAt: true,
      },
    });
  }

  async remove(tenantId: string, agentId: string) {
    // Verify agent belongs to tenant
    await this.findOne(tenantId, agentId);

    await this.prisma.agent.delete({
      where: { id: agentId },
    });

    return { message: 'Agent deleted successfully' };
  }

  async activate(tenantId: string, agentId: string) {
    return this.update(tenantId, agentId, { status: AgentStatus.ACTIVE });
  }

  async deactivate(tenantId: string, agentId: string) {
    return this.update(tenantId, agentId, { status: AgentStatus.PAUSED });
  }
}
