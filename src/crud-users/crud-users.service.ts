import { Injectable } from '@nestjs/common';
import { UserDto } from './dto/crud-user';
import { UpdateCrudUserDto } from './dto/update-crud-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './entities/crud-user.entity';

@Injectable()

export class CrudUsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(userDto: UserDto) {
    try {
      const newUser = new this.userModel(userDto);
      return newUser.save()
    } catch (error) {
      if(error.code === 11000){
        return {
          error: `El email ${userDto.email} ya existe`,
          message: error.message
        };
      }
      return {
        error: error.message,
        message: 'Error al crear el usuario'
      };
    }
  }

  async findAll(): Promise<User[]>{
    try{
      return this.userModel.find().exec()
    } catch (error) {
      return error;
    };
  }

  async findOne(id: string): Promise<User>{
    try{
      return this.userModel.findOne({id}).exec();
    } catch (error) {
      return error;
    };
  }

  async update(id: string, updateCrudUserDto: UpdateCrudUserDto): Promise<User>{
    try{
      return this.userModel.findOneAndUpdate({id} , updateCrudUserDto).exec();
    } catch (error) {
      return error;
    };
  }

  async remove(id: string): Promise<User>{
    try{
      return this.userModel.findOneAndDelete({id}).exec();
    } catch (error) {
      return error;
    };
  }
}
