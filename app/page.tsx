'use client';
import { useState } from 'react';
import './page.css';
import CustomSelect from './component/CustomSelect'; // assicurati che il path sia corretto

type Role = 'developer' | 'fotografo' | 'psicologo';

const personalities = [
  'Analitico',
  'Creativo',
  'Leader',
  'Collaborativo',
  'Pragmatico'
];

const personalityDescriptions: Record<string, string> = {
  'Analitico': 'Ama analizzare dati, individuare schemi e risolvere problemi complessi. Prende decisioni basate su logica e ragionamento piuttosto che sull’istinto.',
  'Creativo': 'Ha una mente aperta e innovativa, sempre pronta a proporre idee originali. Trova soluzioni fuori dagli schemi e ama sperimentare approcci non convenzionali.',
  'Leader': 'Sa guidare un team motivando le persone e coordinando progetti con efficacia. Prende decisioni ponderate e mantiene il gruppo focalizzato sugli obiettivi comuni.',
  'Collaborativo': 'Lavora bene in squadra, ascolta gli altri e contribuisce attivamente al raggiungimento dei risultati. Favorisce un ambiente di cooperazione e supporto reciproco.',
  'Pragmatico': 'Si concentra su soluzioni concrete e realizzabili, evitando teorie astratte. Riesce a portare a termine progetti in modo efficiente e senza sprechi di risorse.'
};

const languages = ['JavaScript', 'Python', 'Java', 'C#', 'Go'];

export default function Home() {
  const [step, setStep] = useState(1);
  const [userInfo, setUserInfo] = useState({ nome: '', cognome: '', email: '', telefono: '' });
  const [role, setRole] = useState<Role | null>(null);
  const [developerData, setDeveloperData] = useState({ personality: '', languages: [] as string[], numberQuiz: '' });
  const [loading, setLoading] = useState(false);
  const [portfolioData, setPortfolioData] = useState<{
    intro: string;
    sections: string[];
  } | null>(null);

  const handleUserInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };

  const handleRoleSelect = (r: Role) => {
    if (r === 'developer') setRole(r);
    else alert(`${r} non disponibile per il momento.`);
  };

  const handleDeveloperChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (name === 'languages' && type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      const checked = target.checked;
      const newLangs = checked ? [...developerData.languages, value] : developerData.languages.filter((l) => l !== value);
      setDeveloperData({ ...developerData, languages: newLangs });
    } else {
      setDeveloperData({ ...developerData, [name]: value });
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...userInfo, role, ...developerData })
      });
      const data = await res.json();
      setPortfolioData({ intro: data.intro, sections: data.sections });
      setStep(4); // mostra portfolio
    } catch (err) {
      console.error(err);
      alert('Errore durante la generazione del portfolio.');
    } finally {
      setLoading(false);
    }
  };

  // ---------------------- STEP 4: Portfolio ----------------------
  if (step === 4 && portfolioData) {
    const { intro, sections } = portfolioData;
    return (
      <div style={{
        fontFamily: "'Inter', Arial, sans-serif",
        background: '#0f172a',
        color: '#f9fafb',
        minHeight: '100vh',
        padding: '40px',
        display: 'flex',
        justifyContent: 'center'
      }}>
        <div style={{
          maxWidth: '800px',
          width: '100%',
          background: '#1e293b',
          borderRadius: '20px',
          padding: '30px',
          boxShadow: '0 12px 30px rgba(0,0,0,0.5)'
        }}>
          {/* Intestazione */}
          <header style={{ textAlign: 'center', marginBottom: '30px' }}>
            <h1 style={{ fontSize: '36px', color: '#6366f1' }}>{userInfo.nome} {userInfo.cognome}</h1>
            <p>{userInfo.email} | {userInfo.telefono}</p>
          </header>

          {/* Intro */}
          <section style={{ marginBottom: '20px' }}>
            <h2 style={{ color: '#cbd5e1', marginBottom: '10px' }}>Profilo</h2>
            <p>{intro}</p>
          </section>

          {/* Sezioni LLM */}
          {sections.map((sec, idx) => (
            <section key={idx} style={{ marginBottom: '20px' }}>
              <h2 style={{ color: '#cbd5e1', marginBottom: '10px' }}>
                {idx === 0 ? 'Esperienze' : idx === 1 ? 'Competenze tecniche' : 'Obiettivi professionali'}
              </h2>
              <p>{sec}</p>
            </section>
          ))}

          <footer style={{ textAlign: 'center', marginTop: '30px', fontSize: '14px', color: '#94a3b8' }}>
            Portfolio generato automaticamente.
          </footer>
        </div>
      </div>
    );
  }

  // ---------------------- FORM STEP 1-3 ----------------------
  return (
    <div className="wrapper">
      {step === 1 && (
        <div className="form-step">
          <h2>Inserisci i tuoi dati</h2>
          <input type="text" name="nome" placeholder="Nome" value={userInfo.nome} onChange={handleUserInfoChange} />
          <input type="text" name="cognome" placeholder="Cognome" value={userInfo.cognome} onChange={handleUserInfoChange} />
          <input type="email" name="email" placeholder="Email" value={userInfo.email} onChange={handleUserInfoChange} />
          <input type="tel" name="telefono" placeholder="Telefono" value={userInfo.telefono} onChange={handleUserInfoChange} />
          <button onClick={() => setStep(2)}>Continua</button>
        </div>
      )}

      {step === 2 && (
        <div className="form-step">
          <h2>Seleziona il tuo ruolo</h2>
          <div className="roles">
            <button onClick={() => handleRoleSelect('developer')}>Developer</button>
            <button onClick={() => handleRoleSelect('fotografo')}>Fotografo</button>
            <button onClick={() => handleRoleSelect('psicologo')}>Psicologo</button>
          </div>
          {role === 'developer' && <button onClick={() => setStep(3)}>Continua</button>}
        </div>
      )}

      {step === 3 && role === 'developer' && (
        <div className="form-step">
          <h2>Developer Form</h2>

          {/* 1️⃣ Personalità */}
          <label>Seleziona la tua personalità</label>
          <CustomSelect
            options={personalities}
            descriptions={personalityDescriptions}
            value={developerData.personality}
            onChange={(val) => setDeveloperData({ ...developerData, personality: val })}
          />

          {/* 2️⃣ Linguaggi */}
          <label>Seleziona i linguaggi di programmazione</label>
          <div className="checkbox-group">
            {languages.map((l) => (
              <label key={l}>
                <input
                  type="checkbox"
                  name="languages"
                  value={l}
                  checked={developerData.languages.includes(l)}
                  onChange={handleDeveloperChange}
                />
                {l}
              </label>
            ))}
          </div>

          {/* 3️⃣ Quiz numerico */}
          <label>Completa la serie numerica: 2, 4, 6, ?</label>
          <input
            type="text"
            name="numberQuiz"
            value={developerData.numberQuiz}
            onChange={handleDeveloperChange}
            placeholder="Risposta"
          />

          <button onClick={handleSubmit}>{loading ? 'Generating...' : 'Conferma e Genera Portfolio'}</button>
        </div>
      )}
    </div>
  );
}