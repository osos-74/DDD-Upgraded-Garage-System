
import { StockRequestDto } from "./stock-request.dto";
import { RestockStockCommand } from "../application/use-cases/commands/restock";

export class StockCommandMapper {

  static toCommand(dto: StockRequestDto): RestockStockCommand{
    return new RestockStockCommand(
      String(dto.productId),
      String(dto.locationId),
      Number(dto.quantity),
    );
    };
  

}
