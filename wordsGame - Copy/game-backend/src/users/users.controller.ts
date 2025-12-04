/* eslint-disable prettier/prettier */
import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { createUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // @Post()
  // async create(@Body() body: { name: string; region: string; city: string }) {
  //   return this.usersService.create(body.name, body.region, body.city);
  // }

  @Post()
  async create(@Body() CreateUserDto: createUserDto) {
    return this.usersService.create(CreateUserDto);
  }

  @Get()
  testConnection(): string {
    return 'hello';
  }
}
