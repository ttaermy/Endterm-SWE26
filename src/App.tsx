import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from '@/i18n/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Projects from '@/pages/Projects';
import ProjectDetail from '@/pages/ProjectDetail';
import EtlPipelineCase from '@/pages/EtlPipelineCase';
import DataWarehouseCase from '@/pages/DataWarehouseCase';
import Skills from '@/pages/Skills';
import Journey from '@/pages/Journey';
import Beyond from '@/pages/Beyond';
import Contact from '@/pages/Contact';
import NotFound from '@/pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="grain min-h-screen bg-forest">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/journey" element={<Journey />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/etl-pipeline" element={<EtlPipelineCase />} />
              <Route path="/projects/data-warehouse" element={<DataWarehouseCase />} />
              <Route path="/projects/:projectId" element={<ProjectDetail />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/beyond" element={<Beyond />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
