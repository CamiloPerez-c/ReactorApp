import { Module, forwardRef } from '@nestjs/common';
import { HitlService } from './hitl.service';
import { HitlController } from './hitl.controller';
import { AuditModule } from '../audit/audit.module';

@Module({
  imports: [forwardRef(() => AuditModule)],
  providers: [HitlService],
  controllers: [HitlController],
  exports: [HitlService],
})
export class HitlModule {}
