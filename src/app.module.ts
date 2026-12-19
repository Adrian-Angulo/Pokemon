import 'dotenv/config';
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
import { EnvConfig } from './common/adapters/env/env.config.js';
import { JoinValidation } from './config/join.validation.js';

@Module({
  imports: [

    ConfigModule.forRoot({
      load: [EnvConfig],
      validationSchema: JoinValidation
    }),
    ServeStaticModule.forRoot({
      rootPath: join(import.meta.dirname, '..', 'public'),
    }),
    MongooseModule.forRoot(process.env.MONGODB ?? '', {
      dbName: 'pokemondb'
    }),
    PokemonModule,
    SeedModule,
    UsersModule,
  ],
  controllers: [AppController],

  providers: [AppService],
})
export class AppModule {
}
