import { Injectable } from '@nestjs/common';

import { PokeResponse } from './interfaces/poke-response.interface.js';
import { InjectModel } from '@nestjs/mongoose';
import { Pokemon } from '../../pokemon/entities/pokemon.entity.js';
import { Model } from 'mongoose';
import { AxiosAdapter } from '../adapters/axios.adapter.js';
import { User } from '../../users/entities/user.entity.js';
import { CreateUserDto } from '../../users/dto/create-user.dto.js';

@Injectable()
export class SeedService {


  constructor(
    @InjectModel(Pokemon.name)
    private readonly db: Model<Pokemon>,
    @InjectModel(User.name)
    private readonly dbUser: Model<User>,
    private readonly http: AxiosAdapter
  ) { }

  async seed() {
    await this.db.deleteMany({});
    const data = await this.http.get<PokeResponse>(
      'https://pokeapi.co/api/v2/pokemon?limit=10',
    );

    const pokemonInsert: { name: string; no: number }[] = [];
    data.results.forEach(async ({ name, url }) => {
      const segments = url.split('/');
      const no = +segments[segments.length - 2];
      pokemonInsert.push({ name, no });
    });
    await this.db.insertMany(pokemonInsert);
    return 'Seed execute';
  }

  async seedUser() {
    await this.dbUser.collection.dropIndex('userName_1');
    await this.dbUser.deleteMany({});
    const users: CreateUserDto[] = [
      {
        name: 'Adrian'
      },
      {
        name: 'Camilo'
      },
      {
        name: 'Edrien'
      },
      {
        name: 'Gladys'
      },
      {
        name: 'Mercedes'
      },

    ];

    await this.dbUser.insertMany(users);

    return 'SEED USERS EXECUTED'

  }
}
