import { Module } from '@nestjs/common';
import { LeadsController } from './leads.controller';
import { LeadsService } from './leads.service';
import { BrasilApiGateway } from './gateways/brasil-api.gateway';

@Module({
  controllers: [LeadsController],
  providers: [LeadsService, BrasilApiGateway],
  exports: [LeadsService],
})
export class LeadsModule {}
