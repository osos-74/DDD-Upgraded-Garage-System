export const INVENTORY_API = Symbol('INVENTORY_API');

export type ReserveStockRequest ={
    readonly productId: string,
    readonly locationId: string,
    readonly quantity: number,
}
export interface InventoryReservationPort {
  reserve( request: ReserveStockRequest[],transactionManager?: any): Promise<string>;
}