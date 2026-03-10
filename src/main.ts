import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { MicroserviceOptions, Transport } from '@nestjs/microservices';

import { envs } from '@config/index';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: {
        port: envs.port,
      },
    },
  );

  const logger = app.select(AppModule).get(Logger);

  await app.listen();

  logger.log(`Orders microservice is listening... on port ${envs.port}`);
}

bootstrap().catch((err) => {
  console.error('Error starting the microservice:', err);
  process.exit(1);
});
