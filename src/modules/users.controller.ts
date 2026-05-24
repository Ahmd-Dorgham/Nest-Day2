import { Controller, Post, Body, Get, Req } from '@nestjs/common';

import { UsersService } from './users.service';

import { CreateUserDto } from './dtos/create-user.dto';
import { SignInDto } from './dtos/sign-in.dto';

import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('sign-up')
  signUp(@Body() dto: CreateUserDto) {
    return this.usersService.signUp(dto);
  }

  @Post('sign-in')
  signIn(@Body() dto: SignInDto) {
    return this.usersService.signIn(dto);
  }

  @ApiBearerAuth()
  @Get('my-profile')
  getProfile(@Req() req: any) {
    return this.usersService.getProfile(req.user.sub);
  }

  @ApiBearerAuth()
  @Get('all')
  getAllUsers(@Req() req: any) {
    return this.usersService.getAllUsers(req.user.sub);
  }
}
