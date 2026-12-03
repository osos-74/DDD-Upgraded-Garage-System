import { Stock } from '../entities/stock';

export const STOCK_REPOSITORY = Symbol('STOCK_REPOSITORY');

export interface StockRepository {
  findByProductAndLocation(
    productId: string,
    locationId: string,
  ): Promise<Stock | null>;

  findForUpdate(
    productId: string,
    locationId: string,
  ): Promise<Stock | null>;


  save(stock: Stock): Promise<void>;

  allocate(
    productId: string,
    locationId: string,
    quantity: number
  ): Promise<boolean>;

  release(
    productId: string,
    locationId: string,
    quantity: number
  ): Promise<void>;
}
