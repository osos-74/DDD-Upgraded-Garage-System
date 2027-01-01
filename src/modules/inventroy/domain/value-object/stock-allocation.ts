import { Uuid } from "@nestjstools/domain-driven-starter";
import { Quantity } from "./quantity";

export type StockAllocation = {
  productId: Uuid;
  locationId: Uuid;
  remainingQuantity: Quantity;
};

// what does stock need to release a reservation?
// productId, locationId, quantity

// what does reservation need to release a stock allocation?
// reservationLineId, remaining quantity

// what can reseration line provide stock ?

// what is the flow of releasing a reservation line?
// 1. The reservation line checks its status to determine if it can be released.
// 2. If the reservation line is in a state that allows for release (not consumed or already released), it proceeds to release.
// 3. asks reservation line to provide the product id , location id, and remaining quantity to create a stock allocation.
// 4. mark reservation line as released and return the stock allocation to the reservation for further processing.
// 4. It returns the list of stock allocations associated with it, which can then be processed by the stock management system to update the available stock.
