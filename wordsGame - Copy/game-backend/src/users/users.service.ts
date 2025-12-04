/* eslint-disable prettier/prettier */

import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { UserDocument, user } from 'src/schemas/user.schema';
import { createUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(user.name) private userModel: Model<UserDocument>) {}

    async create(CreateUserDto: createUserDto): Promise<user> {
    const user = new this.userModel(CreateUserDto);
    return user.save();
  // async create(name: string, region: string, city: string) {
  //   const user = new this.userModel({ name, region, city });
  //   return user.save();
  }
}
