import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';

import { StockRequestDto } from './stock-request.dto';
import { StockCommandMapper } from './stock-command.mapper';

@Controller('/inventory/stocks')
export class StockController {
  constructor(
    private readonly commandBus: CommandBus,
  ) {}

  @Post('/restock')
  @HttpCode(HttpStatus.NO_CONTENT)
  async restock(
    @Body() dto: StockRequestDto,
  ): Promise<void> {
    const stockCommand = StockCommandMapper.toCommand(dto);
    await this.commandBus.execute(stockCommand);
    ;
  }
}
