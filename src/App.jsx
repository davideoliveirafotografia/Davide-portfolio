import { useEffect, useMemo, useState } from "react";

const portfolioPhotos = [
  "/portfolio/portfolio1.webp",
  "/portfolio/portfolio2.webp",
  "/portfolio/portfolio3.webp",
  "/portfolio/portfolio4.webp",
  "/portfolio/portfolio5.webp",
  "/portfolio/portfolio6.webp",
  "/portfolio/portfolio7.webp",
  "/portfolio/portfolio8.webp",
  "/portfolio/portfolio9.webp",
  "/portfolio/portfolio10.webp",
  "/portfolio/portfolio11.webp",
  "/portfolio/portfolio12.webp",
  "/portfolio/portfolio13.webp",
  "/portfolio/portfolio14.webp",
  "/portfolio/portfolio15.webp",
  "/portfolio/portfolio16.webp",
  "/portfolio/portfolio17.webp",
  "/portfolio/portfolio18.webp",
  "/portfolio/portfolio19.webp",
  "/portfolio/portfolio20.webp",
];

const parisPhotos = [
  "/paris2025/paris1.webp",
  "/paris2025/paris2.webp",
  "/paris2025/paris3.webp",
  "/paris2025/paris4.webp",
  "/paris2025/paris5.webp",
  "/paris2025/paris6.webp",
  "/paris2025/paris7.webp",
  "/paris2025/paris8.webp",
  "/paris2025/paris9.webp",
  "/paris2025/paris10.webp",
];

const videoProjects = [
  {
    category: "CURTA-METRAGEM",
    year: "2020",
    title: "Pelos Cantos do Parque",
    vimeoUrl: "https://vimeo.com/1172633355",
  },
  {
    category: "CURTA-METRAGEM",
    year: "2024",
    title: "Cavalo Russo",
    vimeoUrl: "https://vimeo.com/943055508",
  },
  {
    category: "DOCUMENTÁRIO",
    year: "2023",
    title: "A ORFA",
    vimeoUrl: "https://vimeo.com/839899875",
  },
];

function extractVimeoId(url) {
  if (!url) return "";
  const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match ? match[1] : "";
}

function Header({ onMenuOpen }) {
  return (
    <header className="topbar">
      <div className="logo">Davide Oliveira</div>

      <button
        type="button"
        className="menu-toggle"
        aria-label="Abrir menu"
        onClick={onMenuOpen}
      >
        ☰
      </button>
    </header>
  );
}

function MenuOverlay({ currentPage, setCurrentPage, onClose }) {
  const links = [
    { key: "portfolio", label: "PORTFÓLIO" },
    { key: "paris", label: "PARIS 2025" },
    { key: "filmes", label: "FILMES" },
    { key: "contacto", label: "CONTACTO" },
  ];

  return (
    <div className="menu-overlay">
      <div className="menu-top">
        <div className="menu-mark">DAVIDE</div>

        <button
          type="button"
          className="menu-close"
          aria-label="Fechar menu"
          onClick={onClose}
        >
          ×
        </button>
      </div>

      <nav className="menu-nav">
        {links.map((link) => (
          <button
            key={link.key}
            type="button"
            className={`menu-link ${currentPage === link.key ? "active" : ""}`}
            onClick={() => {
              setCurrentPage(link.key);
              onClose();
            }}
          >
            {link.label}
          </button>
        ))}
      </nav>

      <div className="menu-social">
        <a href="https://www.instagram.com/davideoliveirafotografia/" target="_blank" rel="noreferrer">
          Instagram
        </a>
        <a href="https://x.com" target="_blank" rel="noreferrer">
          Whatsapp
        </a>
        <a href="https://www.tiktok.com/@davideoliveirafotografia" target="_blank" rel="noreferrer">
          TikTok
        </a>
      </div>
    </div>
  );
}

function GalleryPage({ title, kicker, photos, openLightbox }) {
  return (
    <main className="page-content">
      <section className="gallery-section">
        <p className="section-kicker">{kicker}</p>
        <h1 className="gallery-title">{title}</h1>

        <div className="gallery">
          {photos.map((photo, index) => (
            <button
              key={`${title}-${index}`}
              type="button"
              className="gallery-item"
              onClick={() => openLightbox(index)}
              aria-label={`Abrir ${title} ${index + 1}`}
            >
              <img src={photo} alt={`${title} ${index + 1}`} loading="lazy" />
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

function VimeoCard({ project }) {
  const vimeoId = extractVimeoId(project.vimeoUrl);
  const isValid = /^\d+$/.test(vimeoId);

  return (
    <article className="video-feature-card">
      <div className="video-frame-wrap video-frame-preview">
        {isValid ? (
          <iframe
            src={`https://player.vimeo.com/video/${vimeoId}?title=1&byline=1&portrait=0&badge=0`}
            title={project.title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="video-placeholder">
            <span>O link Vimeo não está correto</span>
          </div>
        )}
      </div>

      <div className="video-meta video-meta-clean">
        <div className="video-meta-top">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h2>{project.title}</h2>
      </div>
    </article>
  );
}

function FilmesPage() {
  return (
    <main className="content-page filmes-page">
      <section className="section-intro section-intro-video filmes-intro">
        <p className="section-kicker">FILMES</p>
        <h1>Últimos filmes</h1>
      </section>

      <section className="video-showcase video-showcase-filmes">
        {videoProjects.map((project, index) => (
          <VimeoCard key={index} project={project} />
        ))}
      </section>
    </main>
  );
}

function ContactoPage() {
  return (
    <main className="content-page">
      <section className="section-intro">
        <p className="section-kicker">CONTACTO</p>
        <h1>Fala comigo</h1>
         <p className="section-kicker">saber mais</p>
        <p className="section-description">
          Projetos de fotografia, vídeo, retrato editorial, campanhas,
          eventos ou produção de conteúdo para as redes sociais.
        </p>
      </section>

      <section className="contact-block">
        <p>
          <strong>Email:</strong> @davideoliveirafotografia@gmail.com
        </p>
        <p>
          <strong>Contacto:</strong> +351 928 061 876
        </p>
        <p>
          <strong>Localidade:</strong> Guimarães
        </p>
      </section>
    </main>
  );
}

function Lightbox({
  isOpen,
  photos,
  title,
  currentIndex,
  setCurrentIndex,
  closeLightbox,
}) {
  const [zoomed, setZoomed] = useState(false);
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);

  const showNext = () => {
    if (!photos.length) return;
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const showPrev = () => {
    if (!photos.length) return;
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  useEffect(() => {
    setZoomed(false);
  }, [currentIndex, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, photos, closeLightbox]);

  if (!isOpen || !photos.length) return null;

  return (
    <div
      className="lightbox"
      onClick={(e) => {
        if (e.target.classList.contains("lightbox")) closeLightbox();
      }}
      onTouchStart={(e) => {
        setTouchStartX(e.touches[0].clientX);
        setTouchEndX(e.touches[0].clientX);
      }}
      onTouchMove={(e) => {
        setTouchEndX(e.touches[0].clientX);
      }}
      onTouchEnd={() => {
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) showNext();
          else showPrev();
        }
      }}
    >
      <button
        type="button"
        className="lightbox-close"
        onClick={closeLightbox}
        aria-label="Fechar imagem"
      >
        ×
      </button>

      <button
        type="button"
        className="lightbox-btn lightbox-prev"
        onClick={showPrev}
        aria-label="Imagem anterior"
      >
        ‹
      </button>

      <img
        className={`lightbox-img ${zoomed ? "zoomed" : ""}`}
        src={photos[currentIndex]}
        alt={`${title} ${currentIndex + 1}`}
        onClick={() => setZoomed((prev) => !prev)}
      />

      <button
        type="button"
        className="lightbox-btn lightbox-next"
        onClick={showNext}
        aria-label="Imagem seguinte"
      >
        ›
      </button>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("portfolio");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentPhotos = useMemo(() => {
    if (currentPage === "portfolio") return portfolioPhotos;
    if (currentPage === "paris") return parisPhotos;
    return [];
  }, [currentPage]);

  const currentTitle = useMemo(() => {
    if (currentPage === "portfolio") return "Portfólio";
    if (currentPage === "paris") return "Paris 2025";
    return "";
  }, [currentPage]);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  return (
    <div className="site">
      <Header onMenuOpen={() => setMenuOpen(true)} />

      {currentPage === "portfolio" && !menuOpen && (
        <GalleryPage
          title="PORTFÓLIO"
          kicker="de davide Oliveira"
          photos={portfolioPhotos}
          openLightbox={openLightbox}
        />
      )}

      {currentPage === "paris" && !menuOpen && (
        <GalleryPage
          title="PARIS 2025"
          kicker="FOTOGRAFIA DE RUA"
          photos={parisPhotos}
          openLightbox={openLightbox}
        />
      )}

      {currentPage === "filmes" && !menuOpen && <FilmesPage />}

      {currentPage === "contacto" && !menuOpen && <ContactoPage />}

      {menuOpen && (
        <MenuOverlay
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          onClose={() => setMenuOpen(false)}
        />
      )}

      <Lightbox
        isOpen={lightboxOpen}
        photos={currentPhotos}
        title={currentTitle}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
        closeLightbox={closeLightbox}
      />
    </div>
  );
}