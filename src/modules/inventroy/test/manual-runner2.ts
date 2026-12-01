
import { NestFactory } from '@nestjs/core';
import { CommandBus } from '@nestjs/cqrs';

import { AppModule } from '../../../app.module';
import { CreateReservation } from '../application/use-cases/commands/create-reservation';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const commandBus = app.get(CommandBus);

    const command = new CreateReservation([
      {
        productId: '550e8400-e29b-41d4-a716-446655440001',
        locationId: '650e8400-e29b-41d4-a716-446655440001',
        quantity: 2,
      },
      // {
      //   productId: '550e8400-e29b-41d4-a716-446655440001',
      //   locationId: '650e8400-e29b-41d4-a716-446655440002',
      //   quantity: 1,
      // },
    ]);

    console.log('Creating reservation...');

    await commandBus.execute(command);

    console.log('Reservation created successfully!');
  } catch (error) {
    console.error('Reservation failed:', error);
  } finally {
    await app.close();
  }
}

bootstrap();
