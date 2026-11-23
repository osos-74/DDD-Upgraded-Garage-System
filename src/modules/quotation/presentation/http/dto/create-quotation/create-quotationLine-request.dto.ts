import { IsEnum, IsInt, IsPositive, IsUUID, ValidateIf } from "class-validator";

export enum QuotationLineType {
  PART = "PART",
  SERVICE = "SERVICE",
}

export class CreateQuotationLineRequestDto {
  @IsEnum(QuotationLineType)
  type!: QuotationLineType;

  @ValidateIf((o) => o.type === QuotationLineType.PART)
  @IsInt()
  @IsPositive()
  quantity!: number;

  @ValidateIf((o) => o.type === QuotationLineType.PART)
  @IsUUID()
  partId?: string;

  @ValidateIf((o) => o.type === QuotationLineType.SERVICE)
  @IsUUID()
  serviceId?: string;
}
