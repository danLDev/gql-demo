import { Injectable, NotFoundException } from "@nestjs/common";
import { Statement } from "./statement.model";

const statements: Statement[] = [
  { id: 1, fileName: 'statement-1.pdf', invoiceIds: [1, 2, 3], vendorId: 1 },
  { id: 2, fileName: 'statement-2.pdf', invoiceIds: [2, 1], vendorId: 1 },
  { id: 3, fileName: 'statement-3.pdf', invoiceIds: [], vendorId: 2 },
];

type FindManyArgs = {
  id?: number[];
  invoiceIds?: number[];
};

@Injectable()
export class StatementService {
    async findOneById(id: number): Promise<Statement> {
      const statement = statements.find(statement => statement.id === id);

      if (!statement) {
        throw new NotFoundException('Invoice not found');
      }
      
      return statement;
  }

  async findMany({id, invoiceIds}: FindManyArgs): Promise<Statement[]> {
    let selection = [...statements];

    if (id) {
      selection = selection.filter(statement => id.includes(statement.id));
    }

    if (invoiceIds) {
      const keyedInvoiceIds = invoiceIds.reduce((acc, id) => {
        acc[id] = true;
        return acc;
      }, {});
      
      selection = selection.filter(statement => statement.invoiceIds.some(id => keyedInvoiceIds[id]));
    }

    return selection;
  }
}
