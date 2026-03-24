import { Field, Float, ID, ObjectType } from '@nestjs/graphql';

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
}
