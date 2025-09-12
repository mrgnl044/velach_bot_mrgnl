import { Injectable } from '@nestjs/common';
import { Logger } from '@nestjs/common';
import { PoolClient } from 'pg';

import { PgPoolService } from 'src/modules/pg-pool/pg-pool.service';
import { Context, Middleware, MiddlewareNext } from 'src/common/types/bot';

const logger = new Logger('DB Middleware Service');

@Injectable()
export class DbMiddlewareService {
  private poolService: PgPoolService;

  constructor(poolService: PgPoolService) {
    this.poolService = poolService;
  }

  private async middleware(
    context: Context,
    next: MiddlewareNext,
  ): Promise<void> {
    let connection: PoolClient | undefined;

    try {
      connection = await this.poolService.getConnection();
      context.database = { connection };

      await connection.query('BEGIN');
      await next();
      await connection.query('COMMIT');
    } catch (error) {
      logger.error(error);
      if (connection) {
        try {
          await connection.query('ROLLBACK');
        } catch {}
      }
    } finally {
      connection?.release();
    }
  }

  getMiddleware(): Middleware {
    return this.middleware.bind(this);
  }
}
