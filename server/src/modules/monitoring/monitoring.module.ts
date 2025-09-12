import { Module } from '@nestjs/common';

import { MetricsService } from 'src/modules/monitoring/metrics.service';
import { MetricsController } from 'src/modules/monitoring/metrics.controller';
import { HealthController } from 'src/modules/monitoring/health.controller';

@Module({
  providers: [MetricsService],
  controllers: [MetricsController, HealthController],
  exports: [MetricsService],
})
export class MonitoringModule {}


