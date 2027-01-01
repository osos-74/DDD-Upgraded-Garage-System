
import { NestFactory } from '@nestjs/core';
import { CommandBus } from '@nestjs/cqrs';

import { AppModule } from '../../../app.module';
import { RestockStockCommand } from '../application/use-cases/commands/restock';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const commandBus = app.get(CommandBus);

    const command = new RestockStockCommand(
      '550e8400-e29b-41d4-a716-446655440010',
      '650e8400-e29b-41d4-a716-446655440010',
      3,
    );

    console.log('Executing RestockStockCommand...');

    await commandBus.execute(command);

    console.log('Restock completed successfully!');
  } catch (error) {
    console.error('Use case failed:', error);
  } finally {
    await app.close();
  }
}

bootstrap();
