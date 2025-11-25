import { Module } from '@nestjs/common';
import { OrchestrationsService } from './orchestrations.service';
import { OrchestrationsController } from './orchestrations.controller';

@Module({
  providers: [OrchestrationsService],
  controllers: [OrchestrationsController],
  exports: [OrchestrationsService],
})
export class OrchestrationsModule {}
