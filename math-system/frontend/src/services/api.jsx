import { Calculator, BarChart2, Layers, Repeat, Compass } from 'lucide-react';

export const modules = [
  {
    id: 'matrix',
    title: 'Operações com Matrizes',
    description: 'Soma, subtração, multiplicação, inversa, determinante e classificação de matrizes.',
    icon: <BarChart2 size={24} color="var(--accent-blue)" />,
    path: '/matrix'
  },
  {
    id: 'logic',
    title: 'Lógica Proposicional',
    description: 'Geração automática de tabelas verdade, classificação em tautologia, contradição e contingência.',
    icon: <Calculator size={24} color="var(--accent-purple)" />,
    path: '/logic'
  },
  {
    id: 'sets',
    title: 'Teoria de Conjuntos',
    description: 'União, interseção, diferença, complemento, e verificação de subconjuntos.',
    icon: <Layers size={24} color="var(--accent-cyan)" />,
    path: '/sets'
  },
  {
    id: 'conversion',
    title: 'Sistemas Numéricos',
    description: 'Conversão entre bases: Decimal, Binário, Octal e Hexadecimal com passos.',
    icon: <Repeat size={24} color="var(--accent-orange)" />,
    path: '/conversion'
  },
  {
    id: 'algebra',
    title: 'Álgebra e Polinômios',
    description: 'Simplificação de expressões, operações polinomiais e resolução de equações lineares.',
    icon: <Compass size={24} color="var(--accent-green)" />,
    path: '/algebra'
  }
];

export const API_URL = 'http://localhost:5000/api';

export const apiCall = async (endpoint, payload) => {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro na requisição à API.');
    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};
