import { Module } from '@nestjs/common';
import { N8nService } from './n8n.service';
import { N8nController } from './n8n.controller';
import { AuditModule } from '../audit/audit.module';

@Module({
  imports: [AuditModule],
  providers: [N8nService],
  controllers: [N8nController],
  exports: [N8nService],
})
export class N8nModule {}
