import { Controller, Get, Post, Body, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { LeadsService } from './leads.service';

import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { EnrichedLead } from 'src/interfaces/lead.interface';
import { LeadInputDto } from './dto/lead-input.dto';

@ApiTags('leads')
@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  /**
   * Raw CNPJ data lookup for frontend background auto-filling.
   */
  @Get('cnpj/:cnpj')
  @ApiOperation({ summary: 'Consulta bruta de dados de um CNPJ na Receita Federal' })
  @ApiParam({ name: 'cnpj', description: 'CNPJ de 14 dígitos (apenas números ou formatado)', example: '06990590000123' })
  @ApiResponse({ status: 200, description: 'Dados cadastrais brutos do CNPJ retornados com sucesso.' })
  @ApiResponse({ status: 400, description: 'CNPJ com formato inválido.' })
  @ApiResponse({ status: 404, description: 'CNPJ não encontrado na base de dados da Receita Federal.' })
  async getCnpjData(@Param('cnpj') cnpj: string) {
    return await this.leadsService.fetchCnpjRaw(cnpj);
  }

  /**
   * Statelessly processes a lead input, queries Receita Federal, and runs enrichment scoring.
   */
  @Post()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Processa e enriquece um lead com inteligência de mercado de forma stateless' })
  @ApiResponse({ status: 200, description: 'Lead enriquecido, classificado e pontuado com sucesso.' })
  @ApiResponse({ status: 400, description: 'Falha na validação do payload ou CNPJ inválido.' })
  async enrichLead(@Body() leadInput: LeadInputDto): Promise<EnrichedLead> {
    return await this.leadsService.enrich(leadInput);
  }
}
