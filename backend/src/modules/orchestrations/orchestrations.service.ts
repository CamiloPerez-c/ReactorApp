import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateOrchestrationDto } from './dto/create-orchestration.dto';
import { UpdateOrchestrationDto } from './dto/update-orchestration.dto';
import { OrchestrationStatus } from '@prisma/client';

@Injectable()
export class OrchestrationsService {
  constructor(private prisma: PrismaService) {}

  async findAll(tenantId: string, status?: OrchestrationStatus) {
    return this.prisma.orchestration.findMany({
      where: {
        tenantId,
        ...(status && { status }),
      },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(tenantId: string, orchestrationId: string) {
    const orchestration = await this.prisma.orchestration.findFirst({
      where: { id: orchestrationId, tenantId },
      include: {
        creator: true,
      },
    });

    if (!orchestration) {
      throw new NotFoundException('Orchestration not found');
    }

    return orchestration;
  }

  async create(tenantId: string, userId: string, dto: CreateOrchestrationDto) {
    return this.prisma.orchestration.create({
      data: {
        ...dto,
        tenantId,
        createdBy: userId,
      },
    });
  }

  async update(tenantId: string, orchestrationId: string, dto: UpdateOrchestrationDto) {
    await this.findOne(tenantId, orchestrationId);

    return this.prisma.orchestration.update({
      where: { id: orchestrationId },
      data: dto,
    });
  }

  async remove(tenantId: string, orchestrationId: string) {
    await this.findOne(tenantId, orchestrationId);

    await this.prisma.orchestration.delete({
      where: { id: orchestrationId },
    });

    return { message: 'Orchestration deleted successfully' };
  }

  async activate(tenantId: string, orchestrationId: string) {
    return this.update(tenantId, orchestrationId, { status: OrchestrationStatus.ACTIVE });
  }

  async deactivate(tenantId: string, orchestrationId: string) {
    return this.update(tenantId, orchestrationId, { status: OrchestrationStatus.DRAFT });
  }
}
