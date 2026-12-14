import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { PokemonModule } from './pokemon/pokemon.module.js';
import { MongooseModule } from '@nestjs/mongoose';

import { SeedModule } from './common/seed/seed.module.js';
import { UsersModule } from './users/users.module.js';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ServeStaticModule.forRoot({
      rootPath: join(import.meta.dirname, '..', 'public'),
    }),
    MongooseModule.forRoot(process.env.MONGODB ?? ''),
    PokemonModule,
    SeedModule,
    UsersModule,
  ],
  controllers: [AppController],

  providers: [AppService],
})
export class AppModule {
}
