import { Uuid } from '@nestjstools/domain-driven-starter';
import { Quotation } from './aggregate/quotation';
import { QuotationState } from './value-object/quotationState';
import { Discount } from './value-object/discount';
import { QuotationCannotBeModifiedError } from './aggregate/errors/quotationCanNotBeModifiedError';
import { QuotationCannotBeApprovedError } from './aggregate/errors/quotationCanNotBeApprovedError';

describe('Quotation basic tests', () => {
  it('should create a quotation successfully', () => {
    const quotation = Quotation.create(
      Uuid.generate(),
      Uuid.generate(),
      Uuid.generate(),
      Discount.create(0),
      new Date(),
    );

    expect(quotation).toBeInstanceOf(Quotation);
    expect(quotation.getState()).toBe(QuotationState.DRAFT);
    expect(quotation.getLines()).toHaveLength(0);
  });
});