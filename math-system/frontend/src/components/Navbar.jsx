import { Link, useLocation } from 'react-router-dom';
import { Sigma } from 'lucide-react';
import { modules } from '../services/api';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar fade-in">
      <Link to="/" className="navbar-brand">
        <div className="brand-icon">
          <Sigma size={20} color="white" />
        </div>
        MathSys.
      </Link>
      <ul className="navbar-links">
        <li>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            Início
          </Link>
        </li>
        {modules.map((mod) => (
          <li key={mod.id}>
            <Link 
              to={mod.path} 
              className={location.pathname === mod.path ? 'active' : ''}
              title={mod.title}
            >
              {mod.title.split(' ')[0]} {/* Abbreviated for nav */}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
