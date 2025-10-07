import { Module } from '@nestjs/common';
import { CrudUsersService } from './crud-users.service';
import { CrudUsersController } from './crud-users.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './entities/crud-user.entity';


@Module({
  imports: [MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])],
  controllers: [CrudUsersController],
  providers: [CrudUsersService],
})
export class CrudUsersModule {}
