import { Module } from '@nestjs/common';
import { SeedService } from './seed.service.js';
import { SeedController } from './seed.controller.js';
import { PokemonModule } from '../../pokemon/pokemon.module.js';
import { CommonModule } from '../common.module.js';
import { UsersModule } from '../../users/users.module.js';


@Module({
  imports: [PokemonModule, CommonModule, UsersModule],
  controllers: [SeedController],
  providers: [SeedService],
})
export class SeedModule {}
