import { Module } from '@nestjs/common';

import { PgPoolModule } from 'src/modules/pg-pool/pg-pool.module';
import { SeasonService } from 'src/modules/entities/season/season.service';

@Module({
  imports: [PgPoolModule],
  providers: [SeasonService],
  exports: [SeasonService],
})
export class SeasonModule {}


