import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Vendor {
  @Field(type => ID)
  id: number;

  @Field({ nullable: true })
  name?: string;
}
