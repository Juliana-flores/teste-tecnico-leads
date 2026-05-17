import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { Building2, Activity } from 'lucide-react';
import useLeadEnrichment from './hooks/useLeadEnrichment';
import { SearchForm, LeadDetailsContainer } from '@leads/ui';

export function App() {
  const {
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
    enrichLead
  } = useLeadEnrichment();

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    enrichLead();
  };

  return (
    <div className="container">
      {/* 1. APP HEADER */}
      <header className="app-header">
        <div className="logo-container">
          <Building2 size={36} className="logo-icon" />
          <h1 className="logo-text">
            CNPJ & Leads <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--accent)' }}>| Intel</span>
          </h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={16} className="pulse-dot" />
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 500 }}>
            Plataforma de Enriquecimento e Priorização de Leads
          </span>
        </div>
      </header>

      {/* 2. DASHBOARD BODY GRID */}
      <div className="dashboard-grid">
        
        {/* Left Side: Dynamic Query Form */}
        <section className="search-section">
          <SearchForm
            name={name}
            email={email}
            phone={phone}
            cnpj={cnpj}
            isLoading={isLoading}
            formErrors={formErrors}
            apiError={apiError}
            onNameChange={handleNameChange}
            onEmailChange={handleEmailChange}
            onPhoneChange={handlePhoneChange}
            onCnpjChange={handleCnpjChange}
            onSubmit={handleFormSubmit}
          />
        </section>

        {/* Right Side: Animated Data Panels */}
        <section className="results-section">
          <AnimatePresence mode="wait">
            <LeadDetailsContainer lead={selectedLead} isLoading={isLoading} />
          </AnimatePresence>
        </section>

      </div>
    </div>
  );
}

export default App;
