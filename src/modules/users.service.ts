import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import * as bcrypt from 'bcrypt';

import { JwtService } from '@nestjs/jwt';

import { User } from './schemas/user.schema';

import { CreateUserDto } from './dtos/create-user.dto';
import { SignInDto } from './dtos/sign-in.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwtService: JwtService,
  ) {}

  async signUp(dto: CreateUserDto) {
    const userExists = await this.userModel.findOne({
      email: dto.email,
    });

    if (userExists) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.userModel.create({
      ...dto,
      password: hashedPassword,
    });

    return {
      message: 'User created',
      user,
    };
  }

  async signIn(dto: SignInDto) {
    const user = await this.userModel.findOne({
      email: dto.email,
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(dto.password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.jwtService.sign({
      sub: user._id,
      role: user.role,
    });

    return {
      access_token: token,
    };
  }

  async getProfile(userId: string) {
    return this.userModel.findById(userId).select('-password');
  }

  async getAllUsers(currentUserId: string) {
    return this.userModel
      .find({
        _id: { $ne: currentUserId },
      })
      .select('-password');
  }
}
