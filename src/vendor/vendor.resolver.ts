import { Int, Parent, ResolveField } from "@nestjs/graphql";
import { Args, Query, Resolver } from "@nestjs/graphql";

import { VendorService } from "./vendor.service";
import { Vendor } from "./vendor.model";
import { Invoice } from "src/invoice/invoice.model";
import { InvoiceService } from "src/invoice/invoice.service";

@Resolver(() => Vendor)
export class VendorResolver {
  constructor(
    private vendorService: VendorService,
    private invoiceService: InvoiceService
  ) {}

  
  @Query(() => Vendor)
  async vendor(@Args('id', { type: () => Int }) id: number) {
    return this.vendorService.findOneById(id);
  }

  @ResolveField(() => [Invoice])
  async invoices(@Parent() vendor: Vendor) {
    return this.invoiceService.findMany({vendorId: [vendor.id]});
  }
}
