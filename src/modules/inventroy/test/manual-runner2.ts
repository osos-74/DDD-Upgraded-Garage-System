
import { NestFactory } from '@nestjs/core';
import { CommandBus } from '@nestjs/cqrs';

import { AppModule } from '../../../app.module';
import { CreateReservation } from '../application/use-cases/commands/create-reservation';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const commandBus = app.get(CommandBus);

    const createCommand = (quantity: number) =>
      new CreateReservation([
        {
          productId: '550e8400-e29b-41d4-a716-446655440000',
          locationId: '650e8400-e29b-41d4-a716-446655440000',
          quantity,
        },
      ]);

    console.log('Sending two concurrent reservation requests...');

    const results = await Promise.allSettled([
      commandBus.execute(createCommand(1)),
      commandBus.execute(createCommand(1)),
    ]);

    results.forEach((result, index) => {
      if (result.status === 'fulfilled') {
        console.log(`Request ${index + 1}: SUCCESS`);
      } else {
        console.error(
          `Request ${index + 1}: FAILED`,
          result.reason,
        );
      }
    });

  } catch (error) {
    console.error('Test execution failed:', error);
  } finally {
    await app.close();
  }
}

bootstrap();
