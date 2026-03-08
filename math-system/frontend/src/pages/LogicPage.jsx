import { useState } from 'react';
import { apiCall } from '../services/api';
import { Calculator } from 'lucide-react';

export default function LogicPage() {
  const [expression, setExpression] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const insertChar = (char) => {
    setExpression(prev => prev + char);
  };

  const calculate = async (e) => {
    e.preventDefault();
    if (!expression.trim()) return;
    
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const res = await apiCall('/logic/truth-table', { expression });
      setResult(res);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-badge"><Calculator size={14}/> Lógica</div>
        <h1>Lógica Proposicional</h1>
        <p>Gere tabelas verdade completas a partir de expressões lógicas e verifique classificações.</p>
      </div>

      <div className="two-col">
        {/* Input Panel */}
        <div className="card">
          <h2>Expressão Lógica</h2>
          
          <div className="alert alert-info">
            Use os botões para inserir operadores ou digite usando teclado:
            <ul style={{marginLeft: '20px', marginTop: '8px', fontSize: '0.8rem'}}>
              <li>Negação: <b>!</b> ou <b>¬</b></li>
              <li>Conjunção: <b>&amp;</b> ou <b>∧</b></li>
              <li>Disjunção: <b>|</b> ou <b>∨</b></li>
              <li>Implicação: <b>&gt;</b> ou <b>→</b></li>
              <li>Bicondicional: <b>=</b> ou <b>↔</b></li>
            </ul>
          </div>

          <form onSubmit={calculate}>
            <div className="form-group mb-1">
              <input
                type="text"
                className="form-control"
                style={{ fontSize: '1.2rem', padding: '16px' }}
                placeholder="(p ∧ q) → r"
                value={expression}
                onChange={(e) => setExpression(e.target.value)}
              />
            </div>
            
            <div className="set-tags" style={{ marginBottom: '1.5rem', gap: '8px' }}>
              <button type="button" className="tab tooltip" onClick={()=>insertChar('¬')}>¬</button>
              <button type="button" className="tab tooltip" onClick={()=>insertChar('∧')}>∧</button>
              <button type="button" className="tab tooltip" onClick={()=>insertChar('∨')}>∨</button>
              <button type="button" className="tab tooltip" onClick={()=>insertChar('→')}>→</button>
              <button type="button" className="tab tooltip" onClick={()=>insertChar('↔')}>↔</button>
              <button type="button" className="tab tooltip" onClick={()=>insertChar('(')}>(</button>
              <button type="button" className="tab tooltip" onClick={()=>insertChar(')')}>)</button>
              <button type="button" className="tab tooltip" onClick={()=>insertChar('p')}>p</button>
              <button type="button" className="tab tooltip" onClick={()=>insertChar('q')}>q</button>
              <button type="button" className="tab tooltip" onClick={()=>insertChar('r')}>r</button>
            </div>

            <div className="form-row">
              <button type="button" className="btn btn-secondary btn-block" onClick={()=>setExpression('')}>Limpar</button>
              <button type="submit" className="btn btn-primary btn-block" disabled={loading || !expression}>
                {loading ? 'Gerando...' : 'Gerar Tabela'}
              </button>
            </div>
          </form>

          {error && <div className="error-text mt-2">{error}</div>}
        </div>

        {/* Result Panel */}
        <div className="card" style={{ minHeight: '400px' }}>
          <h2>Resultado</h2>
          
          {!result && !loading && (
            <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '2rem' }}>
              Insira uma expressão e clique em gerar para ver a tabela verdade.
            </div>
          )}

          {loading && (
            <div className="text-center mt-3">
              <div className="loading-spinner"></div>
            </div>
          )}

          {result && (
            <div className="fade-in" style={{ overflowX: 'auto' }}>
              <table className="truth-table">
                <thead>
                  <tr>
                    {result.variables.map(v => <th key={v}>{v}</th>)}
                    <th>{expression.toUpperCase()}</th>
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((row, i) => (
                    <tr key={i}>
                      {result.variables.map(v => (
                        <td key={v} className={row[v] ? 'true' : 'false'}>
                          {row[v] ? 'V' : 'F'}
                        </td>
                      ))}
                      <td className={row.result ? 'result-true' : 'result-false'}>
                        {row.result ? 'V' : 'F'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ textAlign: 'center' }}>
                <span className={`classification ${result.classification.toLowerCase().replace('ç','c').replace('ã','a').replace('ê','e')}`}>
                  {result.classification}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
