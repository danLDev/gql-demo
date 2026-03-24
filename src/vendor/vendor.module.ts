import { Module } from "@nestjs/common";
import { VendorResolver } from "./vendor.resolver";
import { VendorService } from "./vendor.service";
import { InvoiceService } from "src/invoice/invoice.service";

@Module({
    imports: [],
    providers: [VendorService, VendorResolver, InvoiceService],
  })
  export class VendorModule {}
  