import { Module } from "@nestjs/common";
import { InvoicesResolver } from "./invoices.resolver";
import { InvoicesService } from "./invoices.service";

@Module({
    imports: [],
    providers: [InvoicesService, InvoicesResolver],
  })
  export class InvoicesModule {}
  