import { Injectable, OnModuleInit } from '@nestjs/common';
import { collectDefaultMetrics, Registry } from 'prom-client';

@Injectable()
export class MetricsService implements OnModuleInit {
  private registry: Registry;

  constructor() {
    this.registry = new Registry();
  }

  onModuleInit(): void {
    collectDefaultMetrics({ register: this.registry, prefix: 'velach_bot_' });
  }

  async getMetrics(): Promise<string> {
    return this.registry.metrics();
  }
}


