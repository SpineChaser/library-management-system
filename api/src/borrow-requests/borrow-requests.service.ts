import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { BorrowStatus } from '../generated/prisma/enums';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { calculateFine } from './fine-calculator';

const BORROWING_PERIOD_DAYS = 14;
const FINE_RATE_PER_DAY = 50;

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    userId: number,
    createBorrowRequestDto: CreateBorrowRequestDto,
  ) {
    const book = await this.prisma.book.findUnique({
      where: { id: createBorrowRequestDto.bookId },
    });

    if (!book) {
      throw new NotFoundException(
        `Book with ID ${createBorrowRequestDto.bookId} was not found`,
      );
    }

    if (book.availableCopies < 1) {
      throw new BadRequestException(
        'This book currently has no available copies',
      );
    }

    const requestDate = new Date();
    const dueDate = new Date(requestDate);
    dueDate.setUTCDate(
      dueDate.getUTCDate() + BORROWING_PERIOD_DAYS,
    );

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: createBorrowRequestDto.bookId,
        requestDate,
        dueDate,
      },
      include: {
        book: true,
      },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async updateStatus(id: number, status: BorrowStatus) {
    const borrowRequest = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!borrowRequest) {
      throw new NotFoundException(
        `Borrow request with ID ${id} was not found`,
      );
    }

    if (
      status === BorrowStatus.RETURNED &&
      borrowRequest.status === BorrowStatus.RETURNED
    ) {
      throw new BadRequestException(
        'This book has already been marked as returned',
      );
    }

    if (status === BorrowStatus.RETURNED) {
      const returnDate = new Date();

      const fineAmount = calculateFine(
        borrowRequest.dueDate,
        returnDate,
        FINE_RATE_PER_DAY,
      );

      return this.prisma.borrowRequest.update({
        where: { id },
        data: {
          status,
          returnDate,
          fineAmount,
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          book: true,
        },
      });
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
    });
  }
}