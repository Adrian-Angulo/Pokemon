import {
  Controller,
  Get,
} from '@nestjs/common';
import { SeedService } from './seed.service.js';

@Controller('seed')
export class SeedController {
  constructor(private readonly seedService: SeedService) { }

  @Get()
  executeSedd() {
    return this.seedService.seed();
  }

  @Get('/users')
  executeSeedUser() {
    return this.seedService.seedUser();
  }
}
