import { useState } from 'react';
import { apiCall } from '../services/api';
import { Layers } from 'lucide-react';

export default function SetsPage() {
  const [setA, setSetA] = useState('1, 2, 3, 4, 5');
  const [setB, setSetB] = useState('4, 5, 6, 7');
  const [setC, setSetC] = useState('');
  const [universal, setUniversal] = useState('1, 2, 3, 4, 5, 6, 7, 8, 9, 10');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [resultLabel, setResultLabel] = useState('');
  const [error, setError] = useState(null);

  const executeOp = async (op, label) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setResultLabel(label);
    
    try {
      let payload = {};
      const setsArray = [setA, setB];
      if (setC) setsArray.push(setC);

      if (['union', 'intersection', 'cardinality'].includes(op)) {
        payload = { sets: setsArray };
      } else if (['difference', 'symmetric-difference', 'subset'].includes(op)) {
        payload = { a: setA, b: setB };
      } else if (op === 'complement') {
        payload = { a: setA, universal };
      }

      const res = await apiCall(`/sets/${op}`, payload);
      setResult(res);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-badge"><Layers size={14}/> Conjuntos</div>
        <h1>Teoria de Conjuntos</h1>
        <p>Realize operações entre múltiplos conjuntos. Separe os elementos por vírgula ou espaço.</p>
      </div>

      <div className="two-col">
        <div className="card">
          <h2>Definir Conjuntos</h2>
          
          <div className="form-group">
            <label>Conjunto Universal (U) - necessário para complemento</label>
            <input 
              type="text" 
              className="form-control" 
              value={universal} 
              onChange={e => setUniversal(e.target.value)} 
              placeholder="Ex: 1, 2, 3..." 
            />
          </div>

          <div className="form-group">
            <label>Conjunto A</label>
            <input 
              type="text" 
              className="form-control" 
              value={setA} 
              onChange={e => setSetA(e.target.value)} 
            />
          </div>

          <div className="form-group">
            <label>Conjunto B</label>
            <input 
              type="text" 
              className="form-control" 
              value={setB} 
              onChange={e => setSetB(e.target.value)} 
            />
          </div>

          <div className="form-group">
            <label>Conjunto C (Opcional - p/ União e Interseção)</label>
            <input 
              type="text" 
              className="form-control" 
              value={setC} 
              onChange={e => setSetC(e.target.value)} 
            />
          </div>
        </div>

        <div className="card">
          <h2>Operações</h2>
          <div className="tabs mb-1">
            <button className="tab" onClick={()=>executeOp('union', 'A ∪ B ∪ C')} disabled={loading}>União (∪)</button>
            <button className="tab" onClick={()=>executeOp('intersection', 'A ∩ B ∩ C')} disabled={loading}>Interseção (∩)</button>
          </div>
          <div className="tabs mb-1">
            <button className="tab" onClick={()=>executeOp('difference', 'A - B')} disabled={loading}>Diferença (A - B)</button>
            <button className="tab" onClick={()=>executeOp('symmetric-difference', 'A ∆ B')} disabled={loading}>Dif. Simétrica (∆)</button>
          </div>
          <div className="tabs mb-1">
            <button className="tab" onClick={()=>executeOp('complement', 'Complemento de A (A\')')} disabled={loading}>Complemento (A')</button>
            <button className="tab" onClick={()=>executeOp('subset', 'Subconjunto (A ⊆ B)')} disabled={loading}>Verificar Subconj.</button>
          </div>
          <div className="tabs mb-1">
            <button className="tab" onClick={()=>executeOp('cardinality', 'Cardinalidade (|A|)')} disabled={loading}>Cardinalidades</button>
          </div>

          {loading && <div className="text-center mt-3"><div className="loading-spinner"></div></div>}

          {error && <div className="result-box error fade-in mt-2">{error}</div>}

          {result && !error && (
            <div className="result-box fade-in mt-2">
              <div className="result-label">{resultLabel}</div>
              
              {result.message ? (
                // Subset result
                <div>
                  <div className="result-value large">{result.message}</div>
                  <div className="set-tags mt-1">
                    <span className="set-tag">Subconjunto: {result.isSubset ? 'Sim' : 'Não'}</span>
                    <span className="set-tag">Próprio: {result.isProperSubset ? 'Sim' : 'Não'}</span>
                  </div>
                </div>
              ) : Array.isArray(result.result) && typeof result.result[0] === 'object' ? (
                // Cardinality result (array of objects)
                <div>
                  {result.result.map((r, i) => (
                    <div key={i} className="mb-1">
                      <strong>{r.label}:</strong> {r.elements.length > 0 ? '{' + r.elements.join(', ') + '}' : '∅'}
                      <br/>
                      <span className="text-muted">Cardinalidade: {r.cardinality}</span>
                    </div>
                  ))}
                </div>
              ) : (
                // Standard set result
                <div>
                  <div className="result-value large">
                    {result.result.length > 0 ? '{ ' + result.result.join(', ') + ' }' : '∅ (Conjunto Vazio)'}
                  </div>
                  <div className="set-tags mt-1">
                    <span className="set-tag">Cardinalidade: {result.cardinality}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
