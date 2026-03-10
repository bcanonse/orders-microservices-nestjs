import { Injectable, Logger } from '@nestjs/common';

import { CreateOrderDto, UpdateOrderDto } from '@orders/dto/';

@Injectable()
export class OrdersService {
  constructor(private readonly _logger: Logger) {}
  create(createOrderDto: CreateOrderDto) {
    this._logger.log(
      `Creating order with data: ${JSON.stringify(createOrderDto)}`,
    );
    return 'This action adds a new order';
  }

  findAll() {
    return `This action returns all orders`;
  }

  findOne(id: number) {
    return `This action returns a #${id} order`;
  }

  changeOrderStatus(id: number, updateOrderDto: UpdateOrderDto) {
    this._logger.log(
      `Changing order status for order #${id} with data: ${JSON.stringify(
        updateOrderDto,
      )}`,
    );
    return `This action returns a #${id} order`;
  }
}
