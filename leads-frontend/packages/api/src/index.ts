import axios from 'axios';
import type { CnpjData, LeadInput, EnrichedLead } from '@leads/interface';

const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const LeadsService = {
  /**
   * Fetches raw background CNPJ information from Brasil API (via backend proxy)
   * to automatically populate Name, Email, and Phone fields on the frontend.
   */
  async getRawCnpj(cnpj: string): Promise<CnpjData> {
    const { data } = await api.get<CnpjData>(`/leads/cnpj/${cnpj}`);
    return data;
  },

  /**
   * Submits a CNPJ, together with optional Name, Email, and Phone inputs
   * to the NestJS stateless engine to perform full enrichment and priority scoring.
   */
  async enrichLead(payload: LeadInput): Promise<EnrichedLead> {
    const { data } = await api.post<EnrichedLead>('/leads', payload);
    return data;
  }
};

export default LeadsService;
