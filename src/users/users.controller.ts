import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {

  constructor(private readonly userService : UsersService) {}

  @Get() // get /users or /user/?role=value
  findAll(@Query('role') role?: 'User' | 'Admin' | 'Moderator') {
    return this.userService.findAll(role);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Post()
  create(@Body() user: {name:string, role:'User' | 'Admin' | 'Moderator', email:string}) {
    return this.userService.create(user);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() userUpdate: {name?:string, role?:'User' | 'Admin' | 'Moderator', email?:string}) {
    return this.userService.update(+id, userUpdate);
  }

  @Delete(':id')
  deleteOne(@Param('id') id: string) {  
    return this.userService.deleteOne(+id);
  }
}
