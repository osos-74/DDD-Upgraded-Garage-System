import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../../app.module';
import { CommandBus } from '@nestjs/cqrs';

import { CancelReservationCommand } from
  '../application/use-cases/commands/cancel-reservation';

async function run() {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const commandBus = app.get(CommandBus);

    const reservationId = '01a23b3a-4556-76ba-8945-95a3334163c4';

    console.log('Starting concurrent cancellation requests...');

    const results = await Promise.allSettled([
      commandBus.execute(new CancelReservationCommand(reservationId)),
    //   commandBus.execute(new CancelReservationCommand(reservationId)    ),
    ]);

    results.forEach((result, index) => {
      console.log(`Request ${index + 1}:`, result);
    });

    console.log('Scenario completed.');
  } finally {
    await app.close();
  }
}

run().catch(console.error);