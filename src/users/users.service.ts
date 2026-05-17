import { Injectable } from '@nestjs/common';
 import { PrismaService } from '../prisma/prisma.service';
 import { CreateUserDto } from './dto/create-user.dto';
 import * as bcrypt from 'bcrypt';

 @Injectable()
 export class UsersService {
   constructor(private readonly prisma: PrismaService) {}

   async create(dto: CreateUserDto) {

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    
     return this.prisma.user.create({ data: {...dto, password: hashedPassword} });
   }

   async findAll() {
     return this.prisma.user.findMany();
   }

   async findOne(id: number) {
     return this.prisma.user.findUnique({ where: { id } });
   }

   async findByEmail(email: string) {
     return this.prisma.user.findUnique({ where: { email } });
   }

   async update(id: number, dto: Partial<CreateUserDto>) {
     return this.prisma.user.update({
       where: { id },
       data: dto,
     });
   }

   async remove(id: number) {
     await this.prisma.user.delete({ where: { id } });
     return { deleted: true };
   }
 }