import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { modules } from '../services/api';

export default function Home() {
  return (
    <div className="home-hero fade-in">
      <div className="page-badge">Bem Vindo ao Sistema</div>
      <h1>Sistema Matemático<br/>Computacional Avançado</h1>
      <p>Uma ferramenta acadêmica interativa para estudantes de matemática, lógica e computação. Explore os módulos abaixo para começar.</p>
      
      <div className="module-grid">
        {modules.map((mod) => (
          <Link to={mod.path} key={mod.id} className="module-card">
            <div className="card-icon">{mod.icon}</div>
            <h3>{mod.title}</h3>
            <p>{mod.description}</p>
            <div className="card-arrow">
              Acessar módulo <ChevronRight size={16} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
