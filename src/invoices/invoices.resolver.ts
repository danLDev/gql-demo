import { Int } from "@nestjs/graphql";
import { Args, Query, Resolver } from "@nestjs/graphql";
import { Invoice } from "./invoice.model";
import { InvoicesService } from "./invoices.service";

@Resolver(() => Invoice)
export class InvoicesResolver {
  constructor(
    private invoicesService: InvoicesService,
  ) {}

  
  @Query(() => Invoice)
  async invoice(@Args('id', { type: () => Int }) id: number) {
    return this.invoicesService.findOneById(id);
  }
}
