import { Module } from '@nestjs/common';
import { SeedService } from './seed.service.js';
import { SeedController } from './seed.controller.js';
import { PokemonModule } from '../../pokemon/pokemon.module.js';

@Module({
  imports: [PokemonModule],
  controllers: [SeedController],
  providers: [SeedService],
})
export class SeedModule {}
