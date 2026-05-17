import React from 'react';
import {
  Search,
  Building2,
  User,
  Mail,
  Phone,
  ShieldAlert,
  Sparkles,
  Loader2
} from 'lucide-react';

interface SearchFormProps {
  name: string;
  email: string;
  phone: string;
  cnpj: string;
  isLoading: boolean;
  formErrors: Record<string, string>;
  apiError: { message: string; details?: string; demoCnpjs?: any[] } | null;
  onNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onPhoneChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCnpjChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function SearchForm({
  name,
  email,
  phone,
  cnpj,
  isLoading,
  formErrors,
  apiError,
  onNameChange,
  onEmailChange,
  onPhoneChange,
  onCnpjChange,
  onSubmit
}: SearchFormProps) {
  return (
    <div className="glass-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <Sparkles size={20} style={{ color: 'var(--primary)' }} />
        <h2 style={{ fontSize: '18px', fontWeight: 600 }}>Enriquecer Lead</h2>
      </div>

      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label className="form-label">
            <User size={14} /> Nome Completo
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="Ex: João da Silva"
            value={name}
            onChange={onNameChange}
          />
          {formErrors.name && <span style={{ fontSize: '12px', color: 'var(--danger)' }}>{formErrors.name}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">
            <Mail size={14} /> E-mail Profissional
          </label>
          <input
            type="email"
            className="form-input"
            placeholder="Ex: contato@empresa.com.br"
            value={email}
            onChange={onEmailChange}
          />
          {formErrors.email && <span style={{ fontSize: '12px', color: 'var(--danger)' }}>{formErrors.email}</span>}
        </div>

        <div className="inline-form-row">
          <div className="form-group">
            <label className="form-label">
              <Phone size={14} /> Telefone
            </label>
            <input
              type="text"
              className="form-input"
              placeholder="Ex: (11) 99999-9999"
              value={phone}
              onChange={onPhoneChange}
            />
            {formErrors.phone && <span style={{ fontSize: '12px', color: 'var(--danger)' }}>{formErrors.phone}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">
              <Building2 size={14} /> CNPJ
            </label>
            <input
              type="text"
              className="form-input"
              placeholder="Ex: 00.000.000/0000-00"
              value={cnpj}
              onChange={onCnpjChange}
            />
            {formErrors.cnpj && <span style={{ fontSize: '12px', color: 'var(--danger)' }}>{formErrors.cnpj}</span>}
          </div>
        </div>

        {apiError && (
          <div className="error-message">
            <div className="error-title">
              <ShieldAlert size={16} />
              <span>{apiError.message}</span>
            </div>
            {apiError.details && <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{apiError.details}</p>}
          </div>
        )}

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 size={16} style={{ animation: 'spin 1s linear infinite', marginRight: '6px' }} />
              Conectando Receita Federal...
            </>
          ) : (
            <>
              <Search size={16} />
              Consultar e Enriquecer
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default SearchForm;
