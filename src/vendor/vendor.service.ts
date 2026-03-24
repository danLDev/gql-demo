import { Injectable } from "@nestjs/common";
import { Vendor } from "./vendor.model";

@Injectable()
export class VendorService {
  async findOneById(id: number): Promise<Vendor> {
    return { id, name: 'Vendor 1' };
  }
}
