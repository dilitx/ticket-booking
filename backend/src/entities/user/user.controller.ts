import { Controller, Get, Post, Put, Delete, Body, Param, Res, Req } from '@nestjs/common';
import type { Response, Request } from 'express';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) {}

  @Get('/')
  async getAllUsers(
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const users = await this.userService.getAllUsers();
    return res.status(200).send(users);
    }

  @Get('/:id')
  async getUser(
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const id = Number(req.params.id);
    const user = await this.userService.getUserById(id);
    
    if (!user) {
      return res.status(404).send({ message: 'User not found' });
    }
    
    return res.status(200).send(user);
  }

  @Post('/')
  async createUser(
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const user = await this.userService.createUser(req.body);
    return res.status(201).send(user);
  }

  @Put('/:id')
  async updateUser(
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const id = Number(req.params.id);
    const user = await this.userService.updateUser(id, req.body);
    return res.status(200).send(user);
  }

  @Delete('/:id')
  async deleteUser(
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const id = Number(req.params.id);
    await this.userService.deleteUser(id);
    return res.status(200).send({ message: 'User deleted' });
  }
}