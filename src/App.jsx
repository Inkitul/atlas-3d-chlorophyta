import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AtlasPage from './pages/AtlasPage';
import ComparisonPage from './pages/ComparisonPage';
import QuizPage from './pages/QuizPage';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedOrganismId, setSelectedOrganismId] = useState('chlamydomonas');

  const handleNavigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreOrganism = (organismId) => {
    setSelectedOrganismId(organismId);
    setActivePage('atlas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="app-main">
        {activePage === 'home' && (
          <HomePage
            onExploreAtlas={handleExploreOrganism}
            onOpenComparison={() => handleNavigate('comparison')}
            onOpenQuiz={() => handleNavigate('quiz')}
          />
        )}

        {activePage === 'atlas' && (
          <AtlasPage
            selectedOrganismId={selectedOrganismId}
            onSelectOrganism={setSelectedOrganismId}
          />
        )}

        {activePage === 'comparison' && (
          <ComparisonPage onSelectOrganism={handleExploreOrganism} />
        )}

        {activePage === 'quiz' && <QuizPage />}
      </main>

      <Footer />
    </div>
  );
}
