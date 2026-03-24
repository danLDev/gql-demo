import { Module } from "@nestjs/common";
import { InvoiceResolver } from "./invoice.resolver";
import { InvoiceService } from "./invoice.service";
import { VendorService } from "src/vendor/vendor.service";
import { StatementService } from "src/statement/statement.service";
@Module({
    imports: [],
    providers: [InvoiceService, VendorService, InvoiceResolver, StatementService],
  })
  export class InvoiceModule {}
  