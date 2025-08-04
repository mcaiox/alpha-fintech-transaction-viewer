import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from '../common/interfaces/transaction.interface';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/enums/user-role.enum';

@Controller('transactions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Get()
  @Roles(UserRole.INPUTTER, UserRole.APPROVER, UserRole.AUDITOR)
  async findAll(@Request() req) {
    return this.transactionsService.findAll(req.user.role);
  }

  @Post()
  @Roles(UserRole.INPUTTER)
  async create(@Body() createTransactionDto: CreateTransactionDto, @Request() req) {
    return this.transactionsService.create(createTransactionDto, req.user.id);
  }

  @Post(':id/approve')
  @Roles(UserRole.APPROVER)
  async approve(@Param('id') id: string, @Request() req) {
    return this.transactionsService.approve(id, req.user.id);
  }
} 