import { Body, Controller, Post } from '@nestjs/common';
import { ValidateUserCreate } from './validation/ValidateUserCreate';
import { CreateUserDto } from './dto/CreateUserDto';
import { ValidationPipe } from 'src/common/pipes/zod.pipe';

@Controller('user')
export class UserController {
  @Post('register')
  register(
    @Body(new ValidationPipe(ValidateUserCreate)) createUserDto: CreateUserDto,
  ) {
    console.log(createUserDto);
  }
}
