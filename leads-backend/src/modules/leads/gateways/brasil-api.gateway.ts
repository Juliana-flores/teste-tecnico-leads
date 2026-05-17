import { Injectable, HttpException, HttpStatus, Logger } from '@nestjs/common';
import axios from 'axios';
import { CNPJResponse } from 'src/interfaces/lead.interface';

@Injectable()
export class BrasilApiGateway {
  private readonly logger = new Logger(BrasilApiGateway.name);

  /**
   * Performs real-time lookup of CNPJ registration details via BrasilAPI.
   */
  async fetchCnpj(cnpj: string): Promise<CNPJResponse> {
    const apiBase = process.env.BRASIL_API_BASE_URL || 'https://brasilapi.com.br/api/cnpj/v1';

    try {
      this.logger.log(`[BrasilApiGateway] Requesting CNPJ ${cnpj} details from external proxy...`);
      const response = await axios.get<CNPJResponse>(`${apiBase}/${cnpj}`, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
      });

      return response.data;
    } catch (error: any) {
      this.logger.error(`[BrasilApiGateway] External query failed for CNPJ ${cnpj}:`, error.message);

      if (error.response) {
        const { status } = error.response;
        if (status === 404) {
          throw new HttpException(
            'CNPJ não encontrado na base de dados da Receita Federal.',
            HttpStatus.NOT_FOUND
          );
        }
        if (status === 429) {
          throw new HttpException(
            'Limite de consultas excedido na API da Receita Federal. Tente novamente em alguns segundos.',
            HttpStatus.TOO_MANY_REQUESTS
          );
        }
        throw new HttpException(
          `A API de Receita Federal retornou status de erro ${status}.`,
          HttpStatus.BAD_GATEWAY
        );
      }

      throw new HttpException(
        {
          message: 'Falha na comunicação com o banco de dados da Receita Federal.',
          details: 'Tente novamente em instantes ou verifique sua conexão com o servidor.',
        },
        HttpStatus.BAD_GATEWAY
      );
    }
  }
}
export default BrasilApiGateway;
