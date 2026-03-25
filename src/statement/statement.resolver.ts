import { Args, Int, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { Invoice } from "src/invoice/invoice.model";
import { InvoiceService } from "src/invoice/invoice.service";
import { Vendor } from "src/vendor/vendor.model";
import { VendorService } from "src/vendor/vendor.service";
import { Statement } from "./statement.model";
import { StatementService } from "./statement.service";

@Resolver(() => Statement)
export class StatementResolver {
  constructor(
    private invoiceService: InvoiceService,
    private statementService: StatementService,
    private vendorService: VendorService,
  ) {}

  @Query(returns => [Statement])
  async statements() {
    return this.statementService.findMany({});
  }
  
  @Query(returns => Statement)
  async statement(@Args('id', { type: () => Int }) id: number) {
    return this.statementService.findOneById(id);
  }


  @ResolveField(returns => String)
  async someReallyExpensiveField(@Parent() statement: Statement) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('Wow, that was slow!');
      }, 5000);
    }); 
  }

  @ResolveField(returns => [Invoice])
  async invoices(@Parent() statement: Statement, @Args('amount_gte', { type: () => Int, nullable: true }) amount_gte: number) {
    return this.invoiceService.findMany({id: statement.invoiceIds, amount_gte});
  }

  @ResolveField(returns => Vendor)
  async vendor(@Parent() statement: Statement) {
    return this.vendorService.findOneById(statement.vendorId);
  }
}
