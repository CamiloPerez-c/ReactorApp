import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { AuditService } from '../audit/audit.service';
import { CreateHitlTaskDto } from './dto/create-hitl-task.dto';
import { ApproveHitlTaskDto } from './dto/approve-hitl-task.dto';
import { RejectHitlTaskDto } from './dto/reject-hitl-task.dto';
import { HitlTaskStatus, HitlTaskType, AuditLogType } from '@prisma/client';

@Injectable()
export class HitlService {
  constructor(
    private prisma: PrismaService,
    private auditService: AuditService,
  ) {}

  async findAll(
    tenantId: string,
    filters?: {
      status?: HitlTaskStatus;
      type?: HitlTaskType;
      agentId?: string;
      caseId?: string;
      createdFrom?: Date;
      createdTo?: Date;
    },
  ) {
    return this.prisma.hitlTask.findMany({
      where: {
        tenantId,
        ...(filters?.status && { status: filters.status }),
        ...(filters?.type && { type: filters.type }),
        ...(filters?.agentId && { agentId: filters.agentId }),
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
            type: true,
          },
        },
        orchestration: {
          select: {
            id: true,
            name: true,
          },
        },
        resolver: {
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

  async findOne(tenantId: string, taskId: string) {
    const task = await this.prisma.hitlTask.findFirst({
      where: { id: taskId, tenantId },
      include: {
        agent: true,
        orchestration: true,
        resolver: true,
      },
    });

    if (!task) {
      throw new NotFoundException('HITL task not found');
    }

    return task;
  }

  async create(tenantId: string, dto: CreateHitlTaskDto) {
    return this.prisma.hitlTask.create({
      data: {
        ...dto,
        tenantId,
        status: HitlTaskStatus.PENDING,
      },
    });
  }

  async approve(tenantId: string, taskId: string, userId: string, dto: ApproveHitlTaskDto) {
    // Verify task belongs to tenant
    const task = await this.findOne(tenantId, taskId);

    if (task.status !== HitlTaskStatus.PENDING) {
      throw new Error('Task is not pending');
    }

    const updatedTask = await this.prisma.hitlTask.update({
      where: { id: taskId },
      data: {
        status: HitlTaskStatus.APPROVED,
        approvedOutput: dto.approvedOutput || task.proposedOutput,
        resolvedByUserId: userId,
        resolvedAt: new Date(),
        resolutionComment: dto.comment,
      },
    });

    // Create audit log
    await this.auditService.create({
      tenantId,
      type: AuditLogType.HITL_APPROVAL,
      userId,
      hitlTaskId: taskId,
      orchestrationId: task.orchestrationId,
      agentId: task.agentId,
      caseId: task.caseId,
      metadata: {
        comment: dto.comment,
      },
      input: task.proposedOutput,
      output: dto.approvedOutput,
    });

    return updatedTask;
  }

  async reject(tenantId: string, taskId: string, userId: string, dto: RejectHitlTaskDto) {
    // Verify task belongs to tenant
    const task = await this.findOne(tenantId, taskId);

    if (task.status !== HitlTaskStatus.PENDING) {
      throw new Error('Task is not pending');
    }

    const updatedTask = await this.prisma.hitlTask.update({
      where: { id: taskId },
      data: {
        status: HitlTaskStatus.REJECTED,
        resolvedByUserId: userId,
        resolvedAt: new Date(),
        resolutionComment: dto.comment,
      },
    });

    // Create audit log
    await this.auditService.create({
      tenantId,
      type: AuditLogType.HITL_REJECTION,
      userId,
      hitlTaskId: taskId,
      orchestrationId: task.orchestrationId,
      agentId: task.agentId,
      caseId: task.caseId,
      metadata: {
        comment: dto.comment,
      },
      input: task.proposedOutput,
    });

    return updatedTask;
  }
}
