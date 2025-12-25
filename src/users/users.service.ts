import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './users.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  create(name: string, email: string, password: string) {
    const user = this.repo.create({ name, email, password });
    return this.repo.save(user);
  }

  async getByEmail(email: string) {
    const user = await this.repo.findOneBy({
      email,
    });
    return user;
  }

  getAllByName(name?: string) {
    return this.repo.find({
      where: {
        name,
      },
    });
  }

  async getById(id: number) {
    if (!id) {
      throw new BadRequestException('No or invalid ID provided');
    }
    const user = await this.repo.findOneBy({
      id,
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async update(id: number, updatedBody: Partial<User>) {
    const user = await this.getById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    Object.assign(user, updatedBody);
    return this.repo.save(user);
  }

  async delete(id: number) {
    const user = await this.getById(id);
    this.repo.remove(user);
  }
}
