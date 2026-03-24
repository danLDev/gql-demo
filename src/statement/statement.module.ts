import { Module } from "@nestjs/common";
import { StatementResolver } from "./statement.resolver";
import { StatementService } from "./statement.service";
import { VendorService } from "src/vendor/vendor.service";
import { InvoiceService } from "src/invoice/invoice.service";

@Module({
    imports: [],
    providers: [StatementService, VendorService, StatementResolver, InvoiceService  ],
  })
  export class StatementModule {}
  