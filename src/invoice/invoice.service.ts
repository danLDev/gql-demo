import { Injectable, NotFoundException } from "@nestjs/common";
import { Invoice } from "./invoice.model";

const invoices: Invoice[] = [
  { id: 1, currencyCode: 'USD', amount: 100, vendorId: 1 },
  { id: 2, currencyCode: 'USD', amount: 200, vendorId: 2 },
  { id: 3, currencyCode: 'GBP', amount: 300, vendorId: 2 },
];

type FindManyArgs = {
  vendorId?: number;
};

@Injectable()
export class InvoiceService {
    async findOneById(id: number): Promise<Invoice> {
      const invoice = invoices.find(invoice => invoice.id === id);
      if (!invoice) {
        throw new NotFoundException('Invoice not found');
      }
      return invoice;
  }

  async findMany({vendorId}: FindManyArgs): Promise<Invoice[]> {
    return invoices.filter(invoice => invoice.vendorId === vendorId);
  }
}
