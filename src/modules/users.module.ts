import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';

import { MongooseModule } from '@nestjs/mongoose';

import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

import { UsersController } from './users.controller';
import { UsersService } from './users.service';

import { User, UserSchema } from './schemas/user.schema';

import { AuthMiddleware } from './middlewares/auth.middleware';
import { AdminMiddleware } from './middlewares/admin.middleware';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: User.name,
        schema: UserSchema,
      },
    ]),

    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        return {
          secret: config.get<string>('JWT_SECRET'),
        };
      },
    }),
  ],

  controllers: [UsersController],

  providers: [UsersService],
})
export class UsersModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes(
      {
        path: 'users/my-profile',
        method: RequestMethod.GET,
      },
      {
        path: 'users/all',
        method: RequestMethod.GET,
      },
    );

    consumer.apply(AdminMiddleware).forRoutes({
      path: 'users/all',
      method: RequestMethod.GET,
    });
  }
}
