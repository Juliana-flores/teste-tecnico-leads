import { Injectable, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { cleanNumberString, enrichLead } from '../../utils/enrichment.util';
import { cnpj as cnpjVal } from 'cpf-cnpj-validator';
import { CNPJResponse, EnrichedLead, LeadInput } from 'src/interfaces/lead.interface';
import { BrasilApiGateway } from './gateways/brasil-api.gateway';

@Injectable()
export class LeadsService {
  private readonly logger = new Logger(LeadsService.name);

  constructor(private readonly brasilApiGateway: BrasilApiGateway) {}

  /**
   * Fetches raw CNPJ registration data from Receita Federal database (via proxy gateway).
   * Utilized in the frontend for live background auto-fill of fields.
   */
  async fetchCnpjRaw(cnpj: string): Promise<CNPJResponse> {
    const cleanedCnpj = cleanNumberString(cnpj);
    if (!cnpjVal.isValid(cleanedCnpj)) {
      throw new HttpException(
        'CNPJ inválido.',
        HttpStatus.BAD_REQUEST
      );
    }

    this.logger.log(`[LeadsService] Fetching raw CNPJ data for background auto-fill of ${cleanedCnpj}...`);
    return await this.brasilApiGateway.fetchCnpj(cleanedCnpj);
  }

  /**
   * Statelessly queries Receita Federal and runs the lead enrichment algorithm in real-time,
   * returning the fully enriched lead information without any persistent database storage.
   */
  async enrich(input: LeadInput): Promise<EnrichedLead> {
    const { name, email, phone, cnpj } = input;

    // 1. Basic check (Although DTO validates this, we keep a defensive assertion)
    if (!cnpj?.trim()) {
      throw new HttpException(
        'O campo CNPJ é obrigatório.',
        HttpStatus.BAD_REQUEST
      );
    }

    // 2. Format and clean CNPJ
    const cleanedCnpj = cleanNumberString(cnpj);
    if (!cnpjVal.isValid(cleanedCnpj)) {
      throw new HttpException(
        'CNPJ inválido. Por favor, verifique a digitação.',
        HttpStatus.BAD_REQUEST
      );
    }

    // 3. Delegate remote query to integration Gateway
    this.logger.log(`[LeadsService] Querying external gateway to enrich CNPJ ${cleanedCnpj}...`);
    const cnpjData = await this.brasilApiGateway.fetchCnpj(cleanedCnpj);

    if (!cnpjData) {
      throw new HttpException(
        'Não foi possível processar os dados cadastrais da empresa.',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }

    // 4. Enrich the lead data on the fly and return immediately
    this.logger.log(`[LeadsService] Processing lead qualification score for ${name || 'N/A'}...`);
    return enrichLead({ name, email, phone, cnpj: cleanedCnpj }, cnpjData);
  }
}
