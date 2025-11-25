import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { UpdateTenantDto } from './dto/update-tenant.dto';

@Injectable()
export class TenantsService {
  constructor(private prisma: PrismaService) {}

  async getTenant(tenantId: string) {
    const tenant = await this.prisma.tenant.findUnique({
      where: { id: tenantId },
      select: {
        id: true,
        name: true,
        slug: true,
        logoUrl: true,
        plan: true,
        isActive: true,
        settings: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!tenant) {
      throw new NotFoundException('Tenant not found');
    }

    return tenant;
  }

  async updateTenant(tenantId: string, dto: UpdateTenantDto) {
    const tenant = await this.prisma.tenant.update({
      where: { id: tenantId },
      data: dto,
      select: {
        id: true,
        name: true,
        slug: true,
        logoUrl: true,
        plan: true,
        isActive: true,
        settings: true,
        updatedAt: true,
      },
    });

    return tenant;
  }

  async getUsageSummary(tenantId: string) {
    // Get current period usage
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const usage = await this.prisma.usageRecord.findFirst({
      where: {
        tenantId,
        periodStart: {
          gte: startOfMonth,
        },
        periodEnd: {
          lte: endOfMonth,
        },
      },
    });

    if (!usage) {
      return {
        periodStart: startOfMonth,
        periodEnd: endOfMonth,
        agentExecutions: 0,
        llmTokensUsed: 0,
        voiceMinutes: 0,
        hitlTasksCreated: 0,
      };
    }

    return usage;
  }
}
