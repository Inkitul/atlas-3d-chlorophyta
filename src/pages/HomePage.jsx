import { ArrowRight, BookOpen, Compass, GitCompareArrows, Layers, Microscope } from 'lucide-react';
import { ORGANISMS } from '../data';

export default function HomePage({ onExploreAtlas, onOpenComparison, onOpenQuiz }) {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-badge mono-label">
              <Microscope size={14} />
              <span>Museu Virtual de Biologia • Algas Verdes</span>
            </div>

            <h1 className="hero-title">
              Atlas 3D | <span className="scientific-name accent">Chlorophyta</span>
            </h1>

            <p className="hero-lead">
              Explore a diversidade morfológica das algas verdes por meio de modelos tridimensionais
              interativos, fotografias microscópicas e atividade de fixação — de{' '}
              <span className="scientific-name">Chlorella</span> e{' '}
              <span className="scientific-name">Chlamydomonas</span> aos talos laminares macroscópicos de{' '}
              <span className="scientific-name">Ulva</span>.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onExploreAtlas('chlamydomonas')}
              >
                <Compass size={18} />
                <span>Explorar o Atlas 3D</span>
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={onOpenComparison}
              >
                <GitCompareArrows size={17} />
                <span>Comparar os 6 organismos</span>
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={onOpenQuiz}
              >
                <BookOpen size={17} />
                <span>Atividade (Quiz)</span>
              </button>
            </div>

            <div className="hero-metrics">
              <div className="metric-card">
                <div className="metric-value">6</div>
                <div className="metric-label">Níveis de organização morfológica</div>
              </div>
              <div className="metric-card">
                <div className="metric-value">360°</div>
                <div className="metric-label">Inspeção anatômica interativa</div>
              </div>
              <div className="metric-card">
                <div className="metric-value">100%</div>
                <div className="metric-label">Geometria 3D em tempo real</div>
              </div>
            </div>
          </div>

          <aside className="glass-panel hero-specimen" aria-label="Acervo do Atlas 3D">
            <div className="specimen-header">
              <div>
                <span className="mono-label" style={{ color: 'var(--emerald)' }}>
                  Acervo do Museu
                </span>
                <h2 style={{ marginTop: '0.2rem' }}>
                  Organismos representativos
                </h2>
              </div>
              <span className="specimen-status">
                <span className="specimen-dot" />
                {ORGANISMS.filter((o) => o.modelReady).length} de {ORGANISMS.length} modelos ativos
              </span>
            </div>

            <div className="specimen-list">
              {ORGANISMS.map((org, idx) => (
                <button
                  key={org.id}
                  type="button"
                  className="specimen-row"
                  onClick={() => onExploreAtlas(org.id)}
                >
                  <div className="specimen-row-left">
                    <span className="specimen-index">0{idx + 1}</span>
                    <div>
                      <div className="specimen-name">{org.name}</div>
                      <div className="specimen-org">{org.morphologyGroup}</div>
                    </div>
                  </div>
                  <span className={`specimen-pill ${org.modelReady ? 'ready' : 'upcoming'}`}>
                    {org.modelReady ? 'Modelo 3D ativo' : 'Próxima etapa'}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="intro-section">
        <div className="container">
          <div className="section-header">
            <span className="mono-label section-kicker">Introdução às Algas Verdes</span>
            <h2 className="section-title">
              Por que estudar a diversidade estrutural das clorófitas?
            </h2>
            <p className="section-desc">
              As algas verdes são organismos eucarióticos fotossintetizantes portadores de clorofilas{' '}
              <em>a</em> e <em>b</em> e reserva de amido intraplastidial — características compartilhadas
              com as plantas terrestres. Estudar sua variedade de planos corporais revela caminhos
              evolutivos distintos para a complexidade biológica.
            </p>
          </div>

          <div className="pillars-grid">
            <article className="pillar-card">
              <div className="pillar-icon">
                <Layers size={20} />
              </div>
              <h3>Evolução da organização do talo</h3>
              <p>
                De células solitárias móveis a colônias integradas, filamentos, células gigantes
                cenocíticas sem septos e lâminas parenquimatosas com duas camadas celulares.
              </p>
            </article>

            <article className="pillar-card">
              <div className="pillar-icon">
                <Microscope size={20} />
              </div>
              <h3>Anatomia clicável e transparente</h3>
              <p>
                No visualizador 3D você pode ocultar a parede celular, destacar organelas como
                cloroplasto em taça, pirenoide e estigma, e ativar legendas explicativas em tempo real.
              </p>
            </article>

            <article className="pillar-card">
              <div className="pillar-icon">
                <BookOpen size={20} />
              </div>
              <h3>Rigor científico para o ensino</h3>
              <p>
                Cada espécime acompanha ficha biológica estruturada com taxonomia, reprodução,
                habitat, importância ecológica e quadro comparativo entre os cinco grupos.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
