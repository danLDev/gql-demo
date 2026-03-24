import { Field, Float, ID, ObjectType } from '@nestjs/graphql';
import { Vendor } from 'src/vendor/vendor.model';

@ObjectType()
export class Invoice {
  @Field(type => ID)
  id: number;

  @Field({ nullable: true })
  currencyCode?: string;

  @Field(type => Float)
  amount: number;

  @Field(type => ID)
  vendorId: number;

  @Field(type => Vendor, {nullable: true})
  vendor?: Vendor;
}
