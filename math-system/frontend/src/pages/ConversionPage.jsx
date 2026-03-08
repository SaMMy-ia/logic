import { useState } from 'react';
import { apiCall } from '../services/api';
import { Repeat } from 'lucide-react';

export default function ConversionPage() {
  const [value, setValue] = useState('1010');
  const [fromBase, setFromBase] = useState('binary');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const convert = async (e) => {
    e.preventDefault();
    if (!value) return;
    
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await apiCall('/conversion/convert', { value, fromBase });
      setResult(res);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-badge"><Repeat size={14}/> Conversão</div>
        <h1>Sistemas Numéricos</h1>
        <p>Converta números entre as bases Decimal, Binário, Octal e Hexadecimal e veja o passo a passo.</p>
      </div>

      <div className="card" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
        <form onSubmit={convert}>
          <div className="form-group">
            <label>Número de Entrada</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                className="form-control"
                style={{ fontSize: '1.2rem', padding: '12px' }}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Excesso de zero..."
              />
              <select 
                className="form-control" 
                style={{ width: '180px', fontWeight: 'bold' }}
                value={fromBase}
                onChange={e => setFromBase(e.target.value)}
              >
                <option value="decimal">Decimal (10)</option>
                <option value="binary">Binário (2)</option>
                <option value="octal">Octal (8)</option>
                <option value="hexadecimal">Hexadecimal (16)</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={loading || !value}>
            {loading ? 'Convertendo...' : 'Converter Base'}
          </button>
        </form>
      </div>

      {error && <div className="result-box error max-w-2xl mx-auto">{error}</div>}

      {result && (
        <div className="fade-in">
          <div className="conversion-grid" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="conversion-card">
              <div className="base-label">Decimal</div>
              <div className="base-value">{result.decimal} <span style={{fontSize:'0.6em', color:'var(--text-muted)'}}>10</span></div>
            </div>
            <div className="conversion-card">
              <div className="base-label">Binário</div>
              <div className="base-value">{result.binary} <span style={{fontSize:'0.6em', color:'var(--text-muted)'}}>2</span></div>
            </div>
            <div className="conversion-card">
              <div className="base-label">Octal</div>
              <div className="base-value">{result.octal} <span style={{fontSize:'0.6em', color:'var(--text-muted)'}}>8</span></div>
            </div>
            <div className="conversion-card">
              <div className="base-label">Hexadecimal</div>
              <div className="base-value">{result.hexadecimal} <span style={{fontSize:'0.6em', color:'var(--text-muted)'}}>16</span></div>
            </div>
          </div>

          {/* Steps Display */}
          <div className="card mt-3" style={{ maxWidth: '800px', margin: '1.5rem auto' }}>
            <h3 className="result-label">Passo a Passo da Divisão (do Decimal)</h3>
            <div className="two-col mt-2">
              <div>
                <h4 style={{fontSize:'0.9rem', color:'var(--text-primary)', marginBottom:'10px'}}>Para Binário (÷2)</h4>
                <ul className="steps-list">
                  {result.steps.toBinary.map((step, i) => (
                    <li key={i}>Quociente: {step.quotient} | Resto: {step.remainder}</li>
                  ))}
                  <li style={{color:'var(--accent-purple-light)', fontWeight:'bold'}}>Leitura invertida dos restos → {result.binary}</li>
                </ul>
              </div>
              
              <div>
                <h4 style={{fontSize:'0.9rem', color:'var(--text-primary)', marginBottom:'10px'}}>Para Hexadecimal (÷16)</h4>
                <ul className="steps-list">
                  {result.steps.toHex.map((step, i) => (
                    <li key={i}>Quociente: {step.quotient} | Resto: {step.remainder}</li>
                  ))}
                  <li style={{color:'var(--accent-purple-light)', fontWeight:'bold'}}>Leitura invertida → {result.hexadecimal}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
