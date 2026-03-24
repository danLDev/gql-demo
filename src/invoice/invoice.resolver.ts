import { Int, Parent, ResolveField } from "@nestjs/graphql";
import { Args, Query, Resolver } from "@nestjs/graphql";
import { Invoice } from "./invoice.model";
import { InvoiceService } from "./invoice.service";
import { VendorService } from "src/vendor/vendor.service";
import { Vendor } from "src/vendor/vendor.model";

@Resolver(() => Invoice)
export class InvoiceResolver {
  constructor(
    private invoicesService: InvoiceService,
    private vendorService: VendorService
  ) {}

  
  @Query(() => Invoice)
  async invoice(@Args('id', { type: () => Int }) id: number) {
    return this.invoicesService.findOneById(id);
  }

  @ResolveField(() => Vendor)
  async vendor(@Parent() invoice: Invoice) {
    return this.vendorService.findOneById(invoice.vendorId);
  }
}
