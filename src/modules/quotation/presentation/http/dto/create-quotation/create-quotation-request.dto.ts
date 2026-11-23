import {
  IsArray,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateQuotationLineRequestDto } from './create-quotationLine-request.dto';

export class CreateQuotationRequestDto {
  @IsUUID()
  customerId!: string;

  @IsUUID()
  vehicleId!: string;

  @IsOptional()
  @Min(0)
  @Max(100)
  discount?: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateQuotationLineRequestDto)
  lines!: CreateQuotationLineRequestDto[];

  @IsString()
  @IsOptional()
  notes?: string;

}