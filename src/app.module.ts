import { Logger, Module } from '@nestjs/common';

import { OrdersModule } from '@orders/orders.module';

@Module({
  imports: [OrdersModule],
  controllers: [],
  providers: [Logger],
  exports: [Logger],
})
export class AppModule {}
