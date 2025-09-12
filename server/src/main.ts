import { config } from 'dotenv';
import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import { MainModule } from 'src/modules/main/main.module';
import { ConfigurationService } from 'src/modules/configuration/configuration.service';

config();

const logger = new Logger('Bootstrap');

async function bootstrap() {
  try {
    const app = await NestFactory.create(MainModule, { bufferLogs: true });

    app.enableShutdownHooks();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    app.use(helmet());
    app.use(
      rateLimit({
        windowMs: 60 * 1000,
        limit: 120,
        standardHeaders: true,
        legacyHeaders: false,
      }),
    );

    const configurationService = app.get(ConfigurationService);
    await app.listen(configurationService.port, configurationService.host);
    logger.log(
      `Listening on ${configurationService.host}:${configurationService.port}`,
    );
  } catch (err) {
    logger.error(err);
    process.exit(1);
  }
}

bootstrap();
