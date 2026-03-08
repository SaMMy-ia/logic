import { useState } from 'react';
import { apiCall } from '../services/api';
import { Compass } from 'lucide-react';

export default function AlgebraPage() {
  const [expression, setExpression] = useState('2x^2 + 3x - 5x + 7 - 2');
  const [exprA, setExprA] = useState('x^2 + 2x + 1');
  const [exprB, setExprB] = useState('2x^2 - x + 3');
  
  const [evalVar, setEvalVar] = useState('x');
  const [evalVal, setEvalVal] = useState('2');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [resultType, setResultType] = useState('');
  const [error, setError] = useState(null);

  const executeOp = async (op, typeLabel) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setResultType(typeLabel);
    
    try {
      let payload = {};
      if (['simplify', 'solve'].includes(op)) {
        if (!expression) throw new Error('Expressão é obrigatória para esta operação.');
        payload = { expression };
      } else if (['add', 'subtract'].includes(op)) {
        if (!exprA || !exprB) throw new Error('Ambas as expressões A e B são obrigatórias.');
        payload = { a: exprA, b: exprB };
      } else if (op === 'evaluate') {
        if (!expression || !evalVar || !evalVal) throw new Error('Expressão, variável e valor numérico são obrigatórios.');
        payload = { expression, variable: evalVar, value: evalVal };
      }

      const res = await apiCall(`/algebra/${op}`, payload);
      setResult(res);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-badge"><Compass size={14}/> Álgebra</div>
        <h1>Álgebra e Polinômios</h1>
        <p>Simplifique, avalie, resolva equações lineares e opere polinômios passo a passo.</p>
      </div>

      <div className="two-col">
        {/* Input Panel */}
        <div>
          <div className="card">
            <h2>Expressão Única</h2>
            <div className="form-group mb-1">
              <label>Expressão / Equação</label>
              <input 
                type="text" 
                className="form-control" 
                value={expression} 
                onChange={e => setExpression(e.target.value)} 
                placeholder="2x + 3x - 5..." 
              />
            </div>
            <div className="form-row">
              <button className="btn btn-primary" onClick={()=>executeOp('simplify', 'Simplificação')}>Simplificar</button>
              <button className="btn btn-primary" onClick={()=>executeOp('solve', 'Resolução (Equação Linear = 0)')}>Resolver (Linear)</button>
            </div>
          </div>

          <div className="card">
            <h2>Operações entre Polinômios</h2>
            <div className="form-group mb-1">
              <label>Polinômio A</label>
              <input type="text" className="form-control" value={exprA} onChange={e => setExprA(e.target.value)} />
            </div>
            <div className="form-group mb-1">
              <label>Polinômio B</label>
              <input type="text" className="form-control" value={exprB} onChange={e => setExprB(e.target.value)} />
            </div>
            <div className="form-row">
              <button className="btn btn-secondary" onClick={()=>executeOp('add', 'Soma (A + B)')}>Somar (A+B)</button>
              <button className="btn btn-secondary" onClick={()=>executeOp('subtract', 'Subtração (A - B)')}>Subtrair (A-B)</button>
            </div>
          </div>

          <div className="card">
            <h2>Avaliação Numérica</h2>
            <div className="form-group mb-1">
              <label>Usar "Expressão Única": {expression}</label>
            </div>
            <div className="form-row" style={{ alignItems: 'flex-end' }}>
              <div className="form-group mb-0">
                <label>Variável</label>
                <input type="text" className="form-control" style={{width:'80px'}} value={evalVar} onChange={e => setEvalVar(e.target.value)} placeholder="x" />
              </div>
              <div className="form-group mb-0">
                <label>Valor</label>
                <input type="number" className="form-control" style={{width:'100px'}} value={evalVal} onChange={e => setEvalVal(e.target.value)} />
              </div>
              <button className="btn btn-secondary" onClick={()=>executeOp('evaluate', 'Avaliação Numérica')}>Avaliar</button>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="card">
          <h2>Resultado</h2>
          
          {loading && <div className="text-center mt-3"><div className="loading-spinner"></div></div>}
          
          {error && <div className="result-box error fade-in mt-2">{error}</div>}

          {result && !error && (
            <div className="result-box fade-in mt-2">
              <div className="result-label">{resultType}</div>
              
              {result.solution !== undefined ? (
                // Solve Result
                <div>
                  <div className="result-value large mb-1" style={{color:'var(--accent-purple-light)'}}>
                    {result.variable} = {result.solution}
                  </div>
                  <h4 className="result-label mt-2">Passos Formados:</h4>
                  <ul className="steps-list mt-1">
                    {result.steps.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
              ) : result.result !== undefined ? (
                // Evaluate or Simplify or Add/Subtract
                <div>
                  <div className="result-value large mb-1">{result.result}</div>
                  
                  {result.steps && result.steps.length > 0 && typeof result.steps[0] === 'string' && (
                    // Logic for evaluate steps
                    <div>
                      <h4 className="result-label mt-2">Valores Substituídos:</h4>
                      <ul className="steps-list mt-1">
                        {result.steps.map((s, i) => <li key={i}>Termo {i+1}: {s}</li>)}
                      </ul>
                    </div>
                  )}

                  {result.steps && result.steps.length > 0 && typeof result.steps[0] === 'object' && (
                    // Logic for simplify terms visualization
                    <div>
                      <h4 className="result-label mt-2">Termos Agrupados:</h4>
                      <div className="set-tags mt-1">
                        {result.steps.map((s, i) => <span key={i} className="set-tag">{s.term}</span>)}
                      </div>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
