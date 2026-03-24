import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { InvoiceModule } from './invoice/invoice.module';
import { VendorModule } from './vendor/vendor.module';
import { StatementModule } from './statement/statement.module';
import { join } from 'node:path';



@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      playground: true,
      graphiql: true,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),

    }),
    InvoiceModule,
    VendorModule,
    StatementModule,
  ],
})
export class AppModule {}
