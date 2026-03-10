import { Logger, Module } from '@nestjs/common';

import { OrdersController } from '@orders/orders.controller';
import { OrdersService } from '@orders/services';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, Logger],
})
export class OrdersModule {}
