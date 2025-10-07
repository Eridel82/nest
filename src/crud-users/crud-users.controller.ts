import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CrudUsersService } from './crud-users.service';
import { UserDto } from './dto/crud-user';
import { UpdateCrudUserDto } from './dto/update-crud-user.dto';

@Controller('users')
export class CrudUsersController {
  constructor(private readonly crudUsersService: CrudUsersService) {}

  //TODO: DAR DE ALTA
  @Post()
  create(@Body() UserDto: UserDto) {
    return this.crudUsersService.create(UserDto); 
  }

  //? OBTENER TODO
  @Get()
  findAll() {
    return this.crudUsersService.findAll();
  }

  //!OBTENER POR ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.crudUsersService.findOne(id);
  }

  //*EDITAR
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCrudUserDto: UpdateCrudUserDto) {
    return this.crudUsersService.update(id, updateCrudUserDto);
  }

  //TODO: ELIMINAR
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.crudUsersService.remove(id);
  }
    
    
}
