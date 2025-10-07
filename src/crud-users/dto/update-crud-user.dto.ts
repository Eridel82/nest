import { PartialType } from '@nestjs/mapped-types';
import { UserDto } from './crud-user';

export class UpdateCrudUserDto extends PartialType(UserDto) {}
