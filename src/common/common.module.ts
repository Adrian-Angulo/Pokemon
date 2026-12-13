import { Module } from '@nestjs/common';
import { SeedModule } from './seed/seed.module.js';
import { AxiosAdapter } from './adapters/axios.adapter.js';

@Module({

  exports: [AxiosAdapter],
  providers: [AxiosAdapter,]
})
export class CommonModule {}
