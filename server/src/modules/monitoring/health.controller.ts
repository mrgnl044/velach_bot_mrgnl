import { Controller, Get } from '@nestjs/common';

@Controller()
export class HealthController {
  @Get('/healthz')
  health(): string {
    return 'ok';
  }

  @Get('/readyz')
  ready(): string {
    return 'ready';
  }
}


