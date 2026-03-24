import { Injectable, NotFoundException } from "@nestjs/common";
import { Vendor } from "./vendor.model";

const vendors: Vendor[] = [
  { id: 1, name: 'Vendor 1' },
  { id: 2, name: 'Vendor 2' },
];
@Injectable()
export class VendorService {
  async findOneById(id: number): Promise<Vendor> {
    const vendor = vendors.find(vendor => vendor.id === id);
    if (!vendor) {
      throw new NotFoundException('Vendor not found');
    }
    return vendor;
  }
}
