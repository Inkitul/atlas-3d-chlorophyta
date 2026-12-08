import { ClipboardCheck, Compass, GitCompareArrows, Home, Microscope } from 'lucide-react';

export default function Navbar({ activePage, onNavigate }) {
  const navItems = [
    { id: 'home', label: 'Início', icon: Home },
    { id: 'atlas', label: 'Atlas 3D', icon: Compass },
    { id: 'comparison', label: 'Comparação', icon: GitCompareArrows },
    { id: 'quiz', label: 'Atividade', icon: ClipboardCheck },
  ];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="brand"
          onClick={() => onNavigate('home')}
          aria-label="Voltar para o início do Atlas 3D Chlorophyta"
        >
          <span className="brand-mark" aria-hidden="true">
            <Microscope size={20} />
          </span>
          <div>
            <div className="brand-title">
              <span>Atlas 3D</span>
              <span className="brand-divider">|</span>
              <span className="brand-taxon">Chlorophyta</span>
            </div>
            <span className="brand-sub">Museu Virtual das Algas Verdes</span>
          </div>
        </button>

        <nav className="nav-links" aria-label="Navegação principal">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-btn ${isActive ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
