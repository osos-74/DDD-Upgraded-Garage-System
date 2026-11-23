import { Body, Controller, Post, HttpCode, HttpStatus } from "@nestjs/common";
// import { CreateQuotationRequest } from "./request/create-order.request";
import { CommandBus } from "@nestjs/cqrs";
import { CreateQuotationRequestDto } from "./dto/create-quotation/create-quotation-request.dto";
import { CreateQuotationCommandMapper } from "./mapper/create-quotation-command.mapper";
import { CreateQuotationCommand } from "../../application/use-cases/commands/create-quotation/create-quotation.command";

@Controller("quotations")
export class QuotationController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createQuotation(
    @Body() request: CreateQuotationRequestDto,
  ): Promise<{ quotation: string }> {
    const command = CreateQuotationCommandMapper.toCommand(request);

    console.log(command.constructor.name);
    console.log(command instanceof CreateQuotationCommand);

    const quotation = await this.commandBus.execute(command);

    return quotation;
  }
}
