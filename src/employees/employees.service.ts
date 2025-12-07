import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class EmployeesService {
  constructor(private readonly databaseService: DatabaseService) {}

  async create(data: Prisma.EmployeeCreateInput) {
    return this.databaseService.employee.create({
      data,
    });
  }

  async findAll(role?: 'Intern' | 'CEO' | 'HR') {
    if (role)
      return this.databaseService.employee.findMany({
        where: {
          role,
        },
      });
    const employeeArray = await this.databaseService.employee.findMany();
    if (!employeeArray.length) {
      return 'There is no employees details';
    }
    return employeeArray;
  }

  async findOne(id: number) {
    return this.databaseService.employee.findUnique({
      where: {
        id,
      },
    });
  }

  async update(id: number, data: Prisma.EmployeeUpdateInput) {
    return this.databaseService.employee.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    try {
      return await this.databaseService.employee.delete({
        where: {
          id,
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Employee with id ${id} not found`);
        }
      }
    }
  }
}
