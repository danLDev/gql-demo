import { Info, Int, Parent, ResolveField } from "@nestjs/graphql";
import { Args, Query, Resolver } from "@nestjs/graphql";
import { Invoice } from "./invoice.model";
import { InvoiceService } from "./invoice.service";
import { VendorService } from "src/vendor/vendor.service";
import { Vendor } from "src/vendor/vendor.model";
import { StatementService } from "src/statement/statement.service";
import { Statement } from "src/statement/statement.model";

@Resolver(() => Invoice)
export class InvoiceResolver {
  constructor(
    private invoicesService: InvoiceService,
    private vendorService: VendorService,
    private statementService: StatementService
  ) {}

  
  @Query(() => Invoice)
  async invoice(@Args('id', { type: () => Int }) id: number) {
    return this.invoicesService.findOneById(id);
  }

  @Query(() => [Invoice])
  async invoices(@Args('amount_gte', { type: () => Int, nullable: true }) amount_gte: number) {
    return this.invoicesService.findMany({amount_gte});
  }

  @ResolveField(() => Vendor)
  async vendor(@Parent() invoice: Invoice) {
    return this.vendorService.findOneById(invoice.vendorId);
  }

  @ResolveField(() => [Statement])
  async statements(@Parent() invoice: Invoice) {
    return this.statementService.findMany({id: [invoice.id]});
  }
}
