import { Module } from '@nestjs/common';

import { TelegramBotModule } from 'src/modules/telegram-bot/telegram-bot.module';
import { AuthModule } from 'src/modules/auth/auth.module';
import { MonitoringModule } from 'src/modules/monitoring/monitoring.module';

@Module({
  imports: [TelegramBotModule, AuthModule, MonitoringModule],
  controllers: [],
  providers: [],
})
export class MainModule {}
