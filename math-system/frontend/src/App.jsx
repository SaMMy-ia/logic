import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MatrixPage from './pages/MatrixPage';
import LogicPage from './pages/LogicPage';
import SetsPage from './pages/SetsPage';
import ConversionPage from './pages/ConversionPage';
import AlgebraPage from './pages/AlgebraPage';
import Navbar from './components/Navbar';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/matrix" element={<MatrixPage />} />
          <Route path="/logic" element={<LogicPage />} />
          <Route path="/sets" element={<SetsPage />} />
          <Route path="/conversion" element={<ConversionPage />} />
          <Route path="/algebra" element={<AlgebraPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
