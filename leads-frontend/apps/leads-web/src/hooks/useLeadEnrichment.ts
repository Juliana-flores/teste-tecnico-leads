import React, { useState, useEffect } from 'react';
import { LeadsService } from '@leads/api';
import type { LeadInput, EnrichedLead } from '@leads/interface';

export function useLeadEnrichment() {
  // Form Inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cnpj, setCnpj] = useState('');

  // Dashboard UI States
  const [selectedLead, setSelectedLead] = useState<EnrichedLead | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState<{ message: string; details?: string; demoCnpjs?: any[] } | null>(null);

  // Trigger background CNPJ lookup to auto-populate other fields when a valid 14-digit CNPJ is reached
  useEffect(() => {
    const cleanCnpj = cnpj.replace(/\D/g, '');
    if (cleanCnpj.length === 14) {
      autoFillFromCnpj(cleanCnpj);
    }
  }, [cnpj]);

  // Helper to format CNPJ: 00.000.000/0000-00
  const formatCNPJ = (value: string) => {
    const cleaned = value.replace(/\D/g, '').substring(0, 14);
    if (cleaned.length <= 2) return cleaned;
    if (cleaned.length <= 5) return `${cleaned.substring(0, 2)}.${cleaned.substring(2)}`;
    if (cleaned.length <= 8) return `${cleaned.substring(0, 2)}.${cleaned.substring(2, 5)}.${cleaned.substring(5)}`;
    if (cleaned.length <= 12) return `${cleaned.substring(0, 2)}.${cleaned.substring(2, 5)}.${cleaned.substring(5, 8)}/${cleaned.substring(8)}`;
    return `${cleaned.substring(0, 2)}.${cleaned.substring(2, 5)}.${cleaned.substring(5, 8)}/${cleaned.substring(8, 12)}-${cleaned.substring(12)}`;
  };

  // Helper to format Phone: (00) 00000-0000 or (00) 0000-0000
  const formatPhone = (value: string) => {
    const cleaned = value.replace(/\D/g, '').substring(0, 11);
    if (cleaned.length <= 2) return cleaned;
    if (cleaned.length <= 6) return `(${cleaned.substring(0, 2)}) ${cleaned.substring(2)}`;
    if (cleaned.length <= 10) return `(${cleaned.substring(0, 2)}) ${cleaned.substring(2, 6)}-${cleaned.substring(6)}`;
    return `(${cleaned.substring(0, 2)}) ${cleaned.substring(2, 7)}-${cleaned.substring(7)}`;
  };

  const handleCnpjChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCnpj(formatCNPJ(e.target.value));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(formatPhone(e.target.value));
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const autoFillFromCnpj = async (cleanCnpj: string) => {
    try {
      setApiError(null);
      const data = await LeadsService.getRawCnpj(cleanCnpj);

      // 1. Auto-fill Name from partner (QSA) or fallback to Corporate Name
      if (data.qsa && data.qsa.length > 0) {
        const titleCasedPartner = data.qsa[0].nome_socio
          .toLowerCase()
          .split(' ')
          .map((word: string) => {
            if (['de', 'da', 'do', 'dos', 'das', 'e'].includes(word)) return word;
            return word.charAt(0).toUpperCase() + word.slice(1);
          })
          .join(' ');
        setName(titleCasedPartner);
      } else {
        const titleCasedCompany = (data.nome_fantasia || data.razao_social)
          .toLowerCase()
          .split(' ')
          .map((word: string) => {
            if (['de', 'da', 'do', 'dos', 'das', 'e'].includes(word)) return word;
            return word.charAt(0).toUpperCase() + word.slice(1);
          })
          .join(' ');
        setName(titleCasedCompany);
      }

      // 2. Auto-fill Email
      if (data.cep) {
        let resolvedEmail = data.email;
        
        if (!resolvedEmail) {
          const companyName = data.nome_fantasia || data.razao_social || '';
          const cleanDomain = companyName
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]/g, '');
          resolvedEmail = `contato@${cleanDomain || 'empresa'}.com.br`;
        }
        
        setEmail(resolvedEmail.toLowerCase());
      }

      // 3. Auto-fill Phone
      const rawData = data as any;
      if (rawData.ddd_telefone_1) {
        setPhone(formatPhone(rawData.ddd_telefone_1));
      } else {
        setPhone('');
      }
    } catch (err) {
      console.warn('Background auto-fill fetch failed:', err);
    }
  };

  // Dynamic Client-side Form Validation
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    // Validate email format ONLY IF provided
    if (email.trim() && !/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'E-mail informado é inválido.';
    }

    // Validate phone length ONLY IF provided
    const cleanPhone = phone.replace(/\D/g, '');
    if (phone.trim() && cleanPhone.length < 10) {
      errors.phone = 'Telefone deve ter DDD e pelo menos 8 dígitos.';
    }

    // CNPJ is strictly mandatory
    const cleanCnpj = cnpj.replace(/\D/g, '');
    if (!cnpj.trim()) {
      errors.cnpj = 'CNPJ é obrigatório.';
    } else if (cleanCnpj.length !== 14) {
      errors.cnpj = 'CNPJ deve conter exatamente 14 dígitos.';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Submit search and enrich lead
  const enrichLead = async () => {
    setApiError(null);

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const payload: LeadInput = {
        name: name.trim() || undefined,
        email: email.trim() || undefined,
        phone: phone.replace(/\D/g, '') || undefined,
        cnpj: cnpj.replace(/\D/g, ''),
      };

      const result = await LeadsService.enrichLead(payload);
      setSelectedLead(result);
      
      // Clear inputs upon success
      setName('');
      setEmail('');
      setPhone('');
      setCnpj('');
    } catch (err: any) {
      console.error('Enrichment query failed:', err);
      
      const errorData = err.response?.data;
      setApiError({
        message: errorData?.message || err?.message || 'O servidor de enriquecimento está offline.',
        details: errorData?.details || 'Certifique-se de que o backend NestJS está ativo em http://localhost:3001.',
        demoCnpjs: errorData?.demoCnpjs
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Forcefully load CNPJ directly (e.g. from error demo suggestions click)
  const loadDemoCnpj = (demoCnpj: string) => {
    setCnpj(formatCNPJ(demoCnpj));
  };

  return {
    name,
    email,
    phone,
    cnpj,
    selectedLead,
    isLoading,
    formErrors,
    apiError,
    handleNameChange,
    handleEmailChange,
    handlePhoneChange,
    handleCnpjChange,
    enrichLead,
    loadDemoCnpj,
    setSelectedLead,
    setApiError
  };
}

export default useLeadEnrichment;
