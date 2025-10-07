import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CrudUsersModule } from './crud-users/crud-users.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    
    CrudUsersModule,
    ConfigModule.forRoot({isGlobal:true}),
    MongooseModule.forRoot(process.env.BASE_URL)
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {

  constructor(private readonly configService:ConfigService){}
}
