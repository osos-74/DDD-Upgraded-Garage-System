import { IsEnum, IsInt, IsPositive, IsUUID, ValidateIf } from "class-validator";

export class StockRequestDto {
  
 @IsUUID()
  productId?: string;

  @IsUUID()
  locationId?: string;
 
  @IsInt()
  @IsPositive()
  quantity!: number;

 

}
