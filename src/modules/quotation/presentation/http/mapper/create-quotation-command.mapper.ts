import { CreateQuotationRequestDto } from "../dto/create-quotation/create-quotation-request.dto";
import { CreateQuotationCommand,CreateQuotationLineInput } from "../../../application/use-cases/commands/create-quotation/create-quotation.command";

import { CreateQuotationLineRequestDto } from "../dto/create-quotation/create-quotationLine-request.dto";


export class CreateQuotationCommandMapper {

  static toCommand(dto: CreateQuotationRequestDto): CreateQuotationCommand{
    return new CreateQuotationCommand(
      String(dto.customerId),
      String(dto.vehicleId),
      dto.lines.map(line => this.mapLine(line)),
      Number(dto.discount),
      String(dto.notes),
    );
    };
  

  private static mapLine(line: CreateQuotationLineRequestDto): CreateQuotationLineInput {
    switch (line.type) {
      case "PART":
        return {
          type: "PART",
          partId: line.partId!,
          quantity: line.quantity!,
        };

      case "SERVICE":
        return {
          type: "SERVICE",
          serviceId: line.serviceId!,
        
        };
        default:
        throw new Error(`Unsupported quotation line type`);
    }
  }
}
