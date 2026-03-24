import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Statement {
  @Field(type => ID)
  id: number;

  @Field(type => String)
  fileName: string;

  @Field(type => ID)
  invoiceIds: number[];

  @Field(type => ID)
  vendorId: number;
}
