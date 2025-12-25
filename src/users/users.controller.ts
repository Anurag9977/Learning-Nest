import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Session,
  UseGuards,
} from '@nestjs/common';
import { UpdateUserDTO } from './DTOs/user/updateUserDTO';
import { UsersService } from './users.service';
import { Serialize } from 'src/interceptors/serialize.interceptor';
import { AuthService } from './auth.service';
import { SignUpDTO } from './DTOs/auth/signUpDTO';
import { SignInDTO } from './DTOs/auth/signInDTO';
import { UserResponseDTO } from './DTOs/user/userResponseDTO';
import { CurrentUser } from 'src/decorators/currentUser.decorator';
import { User } from './users.entity';
import { AuthGuard } from 'src/guards/auth.guard';

@Controller('/auth')
@Serialize(UserResponseDTO)
export class UsersController {
  constructor(
    private userService: UsersService,
    private authService: AuthService,
  ) {}

  @Post('/signup')
  async signUpUser(@Body() body: SignUpDTO, @Session() session: any) {
    const { name, email, password } = body;
    const user = await this.authService.signUp(name, email, password);
    session.userId = user.id;
    return user;
  }

  @Post('/signin')
  async signInUser(@Body() body: SignInDTO, @Session() session: any) {
    const { email, password } = body;
    const user = await this.authService.signIn(email, password);
    session.userId = user.id;
    return user;
  }

  @Get('/currentUser')
  @UseGuards(AuthGuard)
  currentUser(@CurrentUser() user: User) {
    return user;
  }

  @Post('/signOut')
  @UseGuards(AuthGuard)
  signOut(@Session() session: any) {
    session.userId = null;
  }

  @Get('/')
  getAllUsers(@Query('name') name: string) {
    return this.userService.getAllByName(name);
  }

  @Get('/:id')
  getUser(@Param('id') id: string) {
    return this.userService.getById(Number(id));
  }

  @Patch('/:id')
  updateUser(@Param('id') id: string, @Body() body: UpdateUserDTO) {
    this.userService.update(Number(id), body);
  }

  @Delete('/:id')
  deleteUser(@Param('id') id: string) {
    this.userService.delete(Number(id));
  }
}
