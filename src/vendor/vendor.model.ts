import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Invoice } from 'src/invoices/invoice.model';

@ObjectType()
export class Vendor {
  @Field(type => ID)
  id: number;

  @Field({ nullable: true })
  name?: string;

  @Field(type => [Invoice])
  invoices: Invoice[];
}
