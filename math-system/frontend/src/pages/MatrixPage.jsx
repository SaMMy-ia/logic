import { useState } from 'react';
import { apiCall } from '../services/api';
import { BarChart2, Plus, Minus, X, RefreshCw, Hash, Play } from 'lucide-react';

const createEmptyMatrix = (r, c) => Array(Number(r)).fill().map(() => Array(Number(c)).fill(0));

export default function MatrixPage() {
  const [rowsA, setRowsA] = useState(2);
  const [colsA, setColsA] = useState(2);
  const [matrixA, setMatrixA] = useState(createEmptyMatrix(2, 2));

  const [rowsB, setRowsB] = useState(2);
  const [colsB, setColsB] = useState(2);
  const [matrixB, setMatrixB] = useState(createEmptyMatrix(2, 2));

  const [scalar, setScalar] = useState(2);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleDimChange = (matrix, type, value) => {
    let v = Math.max(1, Math.min(10, Number(value)));
    if (matrix === 'A') {
      if (type === 'rows') { setRowsA(v); setMatrixA(createEmptyMatrix(v, colsA)); }
      else { setColsA(v); setMatrixA(createEmptyMatrix(rowsA, v)); }
    } else {
      if (type === 'rows') { setRowsB(v); setMatrixB(createEmptyMatrix(v, colsB)); }
      else { setColsB(v); setMatrixB(createEmptyMatrix(rowsB, v)); }
    }
    setResult(null); setError(null);
  };

  const handleCellChange = (matrix, r, c, val) => {
    const num = val === '' ? 0 : Number(val);
    if (matrix === 'A') {
      const copy = [...matrixA];
      copy[r][c] = num;
      setMatrixA(copy);
    } else {
      const copy = [...matrixB];
      copy[r][c] = num;
      setMatrixB(copy);
    }
  };

  const executeOp = async (op) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      let payload = { matrix: matrixA };
      if (['add', 'subtract', 'multiply'].includes(op)) payload = { a: matrixA, b: matrixB };
      if (op === 'scalar') payload = { matrix: matrixA, scalar };
      
      const res = await apiCall(`/matrix/${op}`, payload);
      setResult({ op, data: res.result || res }); // if type check it returns direct object
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  const renderMatrix = (m) => (
    <table className="matrix-table">
      <tbody>
        {m.map((row, i) => (
          <tr key={i}>
            {row.map((val, j) => <td key={j}>{val}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-badge"><BarChart2 size={14}/> Matrizes</div>
        <h1>Operações com Matrizes</h1>
        <p>Realize cálculos avançados com matrizes de até ordem 10x10.</p>
      </div>

      <div className="two-col">
        {/* Panel A */}
        <div className="card">
          <div className="flex-between mb-1">
            <h2>Matriz A</h2>
            <div className="size-control">
              <input type="number" className="size-btn" value={rowsA} onChange={e=>handleDimChange('A','rows',e.target.value)} min="1" max="10"/>
              <span className="size-value">×</span>
              <input type="number" className="size-btn" value={colsA} onChange={e=>handleDimChange('A','cols',e.target.value)} min="1" max="10"/>
            </div>
          </div>
          <div className="matrix-display" style={{ overflowX: 'auto' }}>
            <div className="matrix-input-grid" style={{ gridTemplateColumns: `repeat(${colsA}, 1fr)` }}>
              {matrixA.map((row, r) => row.map((val, c) => (
                <input 
                  key={`${r}-${c}`}
                  type="number"
                  className="matrix-input-cell"
                  value={val}
                  onChange={e => handleCellChange('A', r, c, e.target.value)}
                />
              )))}
            </div>
          </div>
          
          <div className="mt-3">
            <h3 className="result-label">Operações (Apenas A)</h3>
            <div className="tabs">
              <button className="tab" onClick={()=>executeOp('determinant')}>Determinante</button>
              <button className="tab" onClick={()=>executeOp('inverse')}>Inversa</button>
              <button className="tab" onClick={()=>executeOp('transpose')}>Transposta</button>
            </div>
            <div className="tabs">
              <button className="tab" onClick={()=>executeOp('rank')}>Posto (Rank)</button>
              <button className="tab" onClick={()=>executeOp('check-type')}>Verificar Tipo</button>
            </div>
            <div className="flex-gap mt-2">
              <input type="number" className="form-control" style={{width:'80px'}} value={scalar} onChange={e=>setScalar(e.target.value)} />
              <button className="btn btn-secondary flex-1" onClick={()=>executeOp('scalar')}>Mult. Escalar</button>
            </div>
          </div>
        </div>

        {/* Panel B */}
        <div className="card">
          <div className="flex-between mb-1">
            <h2>Matriz B</h2>
            <div className="size-control">
              <input type="number" className="size-btn" value={rowsB} onChange={e=>handleDimChange('B','rows',e.target.value)} min="1" max="10"/>
              <span className="size-value">×</span>
              <input type="number" className="size-btn" value={colsB} onChange={e=>handleDimChange('B','cols',e.target.value)} min="1" max="10"/>
            </div>
          </div>
          <div className="matrix-display" style={{ overflowX: 'auto' }}>
            <div className="matrix-input-grid" style={{ gridTemplateColumns: `repeat(${colsB}, 1fr)` }}>
              {matrixB.map((row, r) => row.map((val, c) => (
                <input 
                  key={`${r}-${c}`}
                  type="number"
                  className="matrix-input-cell"
                  value={val}
                  onChange={e => handleCellChange('B', r, c, e.target.value)}
                />
              )))}
            </div>
          </div>

          <div className="mt-3">
            <h3 className="result-label">Operações (A e B)</h3>
            <div className="form-row">
              <button className="btn btn-primary btn-block" onClick={()=>executeOp('add')}><Plus size={16}/> A + B</button>
              <button className="btn btn-primary btn-block" onClick={()=>executeOp('subtract')}><Minus size={16}/> A - B</button>
            </div>
            <button className="btn btn-primary btn-block mt-1" onClick={()=>executeOp('multiply')}><X size={16}/> A × B</button>
          </div>
        </div>
      </div>

      {loading && <div className="text-center mt-2"><div className="loading-spinner"></div> processando...</div>}
      
      {error && (
        <div className="result-box error fade-in mt-2">
          <div className="result-label">Erro</div>
          <div className="result-value" style={{color: 'var(--accent-red)', fontSize:'1rem'}}>{error}</div>
        </div>
      )}

      {result && !error && (
        <div className="result-box fade-in mt-2">
          <div className="result-label">Resultado Final</div>
          <div className="matrix-display" style={{ overflowX: 'auto' }}>
            {Array.isArray(result.data) && !result.data.types ? (
              renderMatrix(result.data)
            ) : result.op === 'check-type' ? (
              <div>
                <p className="mb-1"><strong>Ordem:</strong> {matrixA.length} × {matrixA[0].length}</p>
                <div className="set-tags">
                  {result.data.types.map(t => <span key={t} className="set-tag">{t}</span>)}
                </div>
              </div>
            ) : (
              <span className="result-value large">{result.data}</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
