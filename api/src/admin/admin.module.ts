import { Module } from '@nestjs/common';

import { AdminController } from './admin.controller';
import { BorrowRequestsModule } from '../borrow-requests/borrow-requests.module';
import { BookingsModule } from '../bookings/bookings.module';
import { RolesGuard } from '../auth/roles.guard';

@Module({
  imports: [BorrowRequestsModule, BookingsModule],
  controllers: [AdminController],
  providers: [RolesGuard],
})
export class AdminModule {}