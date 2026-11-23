// // presentation/requests/create-quotation.request.ts

// export class CreateQuotationRequest {
//   customerId: string;
//   vehicleId: string;
//   lines: CreateQuotationLineRequest[];
//   discount?: number;
// }

// export type CreateQuotationLineRequest =
//   | PartQuotationLineRequest
//   | ServiceQuotationLineRequest;

// export interface PartQuotationLineRequest {
//   type: 'PART';
//   partId: string;
//   name: string;
//   description: string;
//   quantity: number;
//   unitPrice: number;
// }

// export interface ServiceQuotationLineRequest {
//   type: 'SERVICE';
//   serviceId: string;
//   name: string;
//   description: string;
//   unitPrice: number;
// }