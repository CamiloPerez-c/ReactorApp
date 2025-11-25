import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';
import { AuditLogType } from '@prisma/client';

@Injectable()
export class AuditService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateAuditLogDto) {
    return this.prisma.auditLog.create({
      data: dto,
    });
  }

  async findAll(
    tenantId: string,
    filters?: {
      type?: AuditLogType;
      agentId?: string;
      userId?: string;
      caseId?: string;
      createdFrom?: Date;
      createdTo?: Date;
    },
  ) {
    return this.prisma.auditLog.findMany({
      where: {
        tenantId,
        ...(filters?.type && { type: filters.type }),
        ...(filters?.agentId && { agentId: filters.agentId }),
        ...(filters?.userId && { userId: filters.userId }),
        ...(filters?.caseId && { caseId: filters.caseId }),
        ...(filters?.createdFrom && {
          createdAt: { gte: filters.createdFrom },
        }),
        ...(filters?.createdTo && {
          createdAt: { lte: filters.createdTo },
        }),
      },
      include: {
        agent: {
          select: {
            id: true,
            name: true,
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        orchestration: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 1000, // Limit for performance
    });
  }

  async findOne(tenantId: string, auditId: string) {
    const audit = await this.prisma.auditLog.findFirst({
      where: { id: auditId, tenantId },
      include: {
        agent: true,
        user: true,
        orchestration: true,
        hitlTask: true,
      },
    });

    if (!audit) {
      throw new NotFoundException('Audit log not found');
    }

    return audit;
  }
}
