import { Injectable } from "@nestjs/common";
import { Invoice } from "./invoice.model";

@Injectable()
export class InvoicesService {
  async findOneById(id: number): Promise<Invoice> {
    return { id, currencyCode: 'USD', amount: 100 };
  }
}