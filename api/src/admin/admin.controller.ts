import {
  Controller,
  Get,
  Patch,
  Param,
  Body,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';

import { BorrowRequestsService } from '../borrow-requests/borrow-requests.service';
import { BookingsService } from '../bookings/bookings.service';
import { UpdateBorrowStatusDto } from '../borrow-requests/dto/update-borrow-status.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../generated/prisma/enums';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.LIBRARIAN)
export class AdminController {
  constructor(
    private readonly borrowRequestsService: BorrowRequestsService,
    private readonly bookingsService: BookingsService,
  ) {}

  @Get('borrow-requests')
  findAllBorrowRequests() {
    return this.borrowRequestsService.findAll();
  }

  @Patch('borrow-requests/:id/status')
  updateBorrowRequestStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBorrowStatusDto: UpdateBorrowStatusDto,
  ) {
    return this.borrowRequestsService.updateStatus(
      id,
      updateBorrowStatusDto.status,
    );
  }

  @Get('bookings')
  findAllBookings() {
    return this.bookingsService.findAll();
  }
}
