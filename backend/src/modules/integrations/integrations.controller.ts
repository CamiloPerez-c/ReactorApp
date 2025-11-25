import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { IntegrationsService } from './integrations.service';
import { CreateIntegrationDto } from './dto/create-integration.dto';
import { TenantId } from '../../common/decorators/tenant.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('api/v1/integrations')
@UseGuards(JwtAuthGuard, RolesGuard)
export class IntegrationsController {
  constructor(private integrationsService: IntegrationsService) {}

  @Get()
  async findAll(@TenantId() tenantId: string) {
    return this.integrationsService.findAll(tenantId);
  }

  @Get(':id')
  async findOne(@TenantId() tenantId: string, @Param('id') integrationId: string) {
    return this.integrationsService.findOne(tenantId, integrationId);
  }

  @Post()
  @Roles(UserRole.OWNER, UserRole.ADMIN)
  async create(@TenantId() tenantId: string, @Body() dto: CreateIntegrationDto) {
    return this.integrationsService.create(tenantId, dto);
  }

  @Patch(':id')
  @Roles(UserRole.OWNER, UserRole.ADMIN)
  async update(
    @TenantId() tenantId: string,
    @Param('id') integrationId: string,
    @Body() dto: Partial<CreateIntegrationDto>,
  ) {
    return this.integrationsService.update(tenantId, integrationId, dto);
  }

  @Delete(':id')
  @Roles(UserRole.OWNER, UserRole.ADMIN)
  async remove(@TenantId() tenantId: string, @Param('id') integrationId: string) {
    return this.integrationsService.remove(tenantId, integrationId);
  }
}
