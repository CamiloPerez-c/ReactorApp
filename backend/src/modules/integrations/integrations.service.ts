import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateIntegrationDto } from './dto/create-integration.dto';

@Injectable()
export class IntegrationsService {
  constructor(private prisma: PrismaService) {}

  async findAll(tenantId: string) {
    const integrations = await this.prisma.integration.findMany({
      where: { tenantId },
      orderBy: { createdAt: 'desc' },
    });

    // Mask auth secrets in response
    return integrations.map((integration) => ({
      ...integration,
      auth: integration.auth ? { ...integration.auth, tokens: '***masked***' } : null,
    }));
  }

  async findOne(tenantId: string, integrationId: string, includeSensitive = false) {
    const integration = await this.prisma.integration.findFirst({
      where: { id: integrationId, tenantId },
    });

    if (!integration) {
      throw new NotFoundException('Integration not found');
    }

    if (!includeSensitive && integration.auth) {
      return {
        ...integration,
        auth: { ...integration.auth, tokens: '***masked***' },
      };
    }

    return integration;
  }

  async create(tenantId: string, dto: CreateIntegrationDto) {
    return this.prisma.integration.create({
      data: {
        ...dto,
        tenantId,
      },
    });
  }

  async update(tenantId: string, integrationId: string, dto: Partial<CreateIntegrationDto>) {
    await this.findOne(tenantId, integrationId);

    return this.prisma.integration.update({
      where: { id: integrationId },
      data: dto,
    });
  }

  async remove(tenantId: string, integrationId: string) {
    await this.findOne(tenantId, integrationId);

    await this.prisma.integration.delete({
      where: { id: integrationId },
    });

    return { message: 'Integration deleted successfully' };
  }
}
