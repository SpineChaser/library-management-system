import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { BookingStatus } from '../generated/prisma/enums';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, createBookingDto: CreateBookingDto) {
    const { spaceId, startTime, endTime } = createBookingDto;

    const bookingStart = new Date(startTime);
    const bookingEnd = new Date(endTime);

    if (bookingEnd <= bookingStart) {
      throw new BadRequestException(
        'Booking end time must be later than start time',
      );
    }

    const space = await this.prisma.space.findUnique({
      where: { id: spaceId },
    });

    if (!space || !space.isActive) {
      throw new NotFoundException(
        `Active space with ID ${spaceId} was not found`,
      );
    }

    // Find an existing booking that overlaps this requested time.
    // Cancelled bookings do not block a new reservation.
    const conflictingBooking = await this.prisma.booking.findFirst({
      where: {
        spaceId,
        status: {
          not: BookingStatus.CANCELLED,
        },
        startTime: {
          lt: bookingEnd,
        },
        endTime: {
          gt: bookingStart,
        },
      },
    });

    if (conflictingBooking) {
      throw new ConflictException(
        'This space is already booked during the selected time',
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId,
        startTime: bookingStart,
        endTime: bookingEnd,
      },
      include: {
        space: true,
      },
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        space: true,
      },
      orderBy: {
        startTime: 'asc',
      },
    });
  }
}