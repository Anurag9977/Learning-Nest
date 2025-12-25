import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private userService: UsersService) {}

  async signUp(name: string, email: string, password: string) {
    const checkUser = await this.userService.getByEmail(email);
    if (checkUser) {
      throw new BadRequestException('User already signed up. Please log in');
    }
    // Hashing the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    return await this.userService.create(name, email, hashedPassword);
  }

  async signIn(email: string, password: string) {
    const checkUser = await this.userService.getByEmail(email);
    if (!checkUser) {
      throw new NotFoundException('User not found. Please sign up');
    }
    // Check password
    const isPasswordMatching = await bcrypt.compare(
      password,
      checkUser.password,
    );
    if (!isPasswordMatching) {
      throw new UnauthorizedException('Invalid Password');
    }
    return checkUser;
  }
}
