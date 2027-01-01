
import { NestFactory } from '@nestjs/core';
import { CommandBus } from '@nestjs/cqrs';

import { AppModule } from '../../../app.module';
import { CreateReservation } from '../application/use-cases/commands/create-reservation';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const commandBus = app.get(CommandBus);

    const command1 = new CreateReservation([
  {
    productId: '550e8400-e29b-41d4-a716-446655440010',
    locationId: '650e8400-e29b-41d4-a716-446655440010',
    quantity: 1,
  },
]);

const command2 = new CreateReservation([
  {
    productId: '550e8400-e29b-41d4-a716-446655440010',
    locationId: '650e8400-e29b-41d4-a716-446655440010',
    quantity: 1,
  },
]);
const command3 = new CreateReservation([
  {
    productId: '550e8400-e29b-41d4-a716-446655440010',
    locationId: '650e8400-e29b-41d4-a716-446655440010',
    quantity: 1,
  },
]);
const command4 = new CreateReservation([
  {
    productId: '550e8400-e29b-41d4-a716-446655440010',
    locationId: '650e8400-e29b-41d4-a716-446655440010',
    quantity: 1,
  },
]);


const results = await Promise.allSettled([
  commandBus.execute(command1),
  commandBus.execute(command2),
  commandBus.execute(command3),
    commandBus.execute(command4),

]);

console.log(
  results.map((result, index) => ({
    request: index + 1,
    status: result.status,
    error: result.status === 'rejected'
      ? result.reason.message
      : undefined,
  })),
);
  } catch (error) {
    console.error('Reservation failed:', error);
  } finally {
    await app.close();
  }
}

bootstrap();
