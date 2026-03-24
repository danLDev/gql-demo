import { Injectable, NotFoundException } from "@nestjs/common";
import { Invoice } from "./invoice.model";

const invoices: Invoice[] = [
  { id: 1, currencyCode: 'USD', amount: 100, vendorId: 1 },
  { id: 2, currencyCode: 'USD', amount: 200, vendorId: 1 },
  { id: 3, currencyCode: 'GBP', amount: 300, vendorId: 1 },
];

type FindManyArgs = {
  vendorId?: number[];
  id?: number[];
  amount_gte?: number;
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

  async findMany({vendorId, id, amount_gte}: FindManyArgs): Promise<Invoice[]> {
    let selection = [...invoices];

    if (vendorId) {
      selection = selection.filter(invoice => vendorId.includes(invoice.vendorId));
    }

    if (id) {
      selection = selection.filter(invoice => id.includes(invoice.id));
    }

    if (amount_gte) {
      selection = selection.filter(invoice => invoice.amount >= amount_gte);
    }

    return selection;
  }
}
