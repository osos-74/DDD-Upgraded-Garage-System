
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { QuotationModule } from './modules/quotation/quotation.module';
import { InventoryModule } from './modules/inventroy/inventory.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5433,
      username: 'garage',
      password: 'garage_dev_password',
      database: 'garage_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    QuotationModule,
    InventoryModule,
  ],
})
export class AppModule {}
