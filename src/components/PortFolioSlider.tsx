import React, { useState, useEffect } from 'react';

const PortfolioSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [cardsToShow, setCardsToShow] = useState(4);

  const projects = [
    { image: "https://images.unsplash.com/photo-1681337150861-717596b6ffd4?w=600&auto=format&fit=crop&q=60", title: "Bridal Gown", category: "Custom Wedding Dress" },
    { image: "https://images.unsplash.com/photo-1680345575812-2f6878d7d775?w=600&auto=format&fit=crop&q=60", title: "African Kitenge Suit", category: "Modern Cultural Wear" },
    { image: "https://images.unsplash.com/photo-1628565931779-4f4f0b4f578a?w=600&auto=format&fit=crop&q=60", title: "Official Suit", category: "Men Tailored Suit" },
    { image: "https://images.unsplash.com/photo-1664362114055-f09172ccf0e4?w=600&auto=format&fit=crop&q=60", title: "Ladies Fashion Dress", category: "Custom Body Fit" },
    { image: "https://images.unsplash.com/photo-1581523216537-b5d28efa7e69?w=600&auto=format&fit=crop&q=60", title: "Kids Outfit", category: "Custom Kids Design" }
  ];

  // Adjust cards based on screen width
  useEffect(() => {
    const handleResize = () => setCardsToShow(window.innerWidth < 768 ? 1 : 4);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => setCurrentIndex((prev) => (prev + 1) % projects.length), 4000);
    return () => clearInterval(timer);
  }, [projects.length]);

  const getVisibleProjects = () => {
    const visible = [];
    for (let i = 0; i < cardsToShow; i++) {
      visible.push((currentIndex + i) % projects.length);
    }
    return visible;
  };

  return (
    <>
      <style>{`
        @import url('https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css');

        .portfolio-section { background: linear-gradient(135deg, #fff5f5 0%, #ffffff 50%, #fef3f3 100%); padding: 100px 0; position: relative; }
        .section-header { text-align: center; margin-bottom: 80px; }
        .section-title { font-size: 3rem; font-weight: bold; margin-bottom: 0.5rem; }
        .text-cyan { color: #06b6d4; } .text-coral { color: #ff6b6b; }
        .dim-text { font-size: 3.5rem; font-weight: bold; color: #fecaca; opacity: 0.25; letter-spacing: 0.3em; margin-top: 1rem; }
        .slider-container { position: relative; display: flex; gap: 20px; justify-content: center; align-items: center; padding: 0 20px; }
        .project-card { position: relative; border-radius: 20px; overflow: hidden; cursor: pointer; transition: all 0.5s ease; box-shadow: 0 15px 40px rgba(0,0,0,0.15); flex: 0 0 calc(25% - 15px); }
        @media (max-width: 767px) { .project-card { flex: 0 0 100%; } }
        .card-image { width: 100%; height: 500px; object-fit: cover; transition: transform 0.5s ease; }
        .project-card:hover .card-image { transform: scale(1.1); }
        .card-overlay { position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%); padding: 30px; transform: translateY(100%); transition: transform 0.4s ease, opacity 0.4s ease; opacity: 0; }
        .project-card:hover .card-overlay, .project-card.show-overlay .card-overlay { transform: translateY(0); opacity: 1; }
        .project-title { font-size: 1.8rem; font-weight: bold; color: white; margin-bottom: 0.5rem; }
        .project-category { font-size: 1rem; color: rgba(255,255,255,0.9); }
        .pagination-dots { display: flex; justify-content: center; gap: 10px; margin-top: 60px; }
        .dot-btn { width: 12px; height: 12px; border-radius: 50%; background: #fecaca; border: none; cursor: pointer; transition: all 0.3s ease; }
        .dot-btn.active { background: #ff6b6b; }
        .nav-arrow { position: absolute; top: 50%; transform: translateY(-50%); width: 50px; height: 50px; border-radius: 50%; background: rgba(255,107,107,0.2); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.3s ease; z-index: 10; }
        .nav-arrow:hover { background: rgba(255,107,107,0.4); transform: translateY(-50%) scale(1.1); }
        .nav-arrow.left { left: 20px; } .nav-arrow.right { right: 20px; }
        .arrow-icon { width: 20px; height: 20px; stroke: #ff6b6b; stroke-width: 3; fill: none; }
      `}</style>

      <section className="portfolio-section">
        <div className="container-fluid">
          <div className="section-header">
            <h2 className="section-title">
              Our Recent <span className="text-cyan">Tailoring</span> & Fashion <span className="text-coral">Projects</span>
            </h2>
            <div className="dim-text">PORTFOLIO</div>
          </div>

          <div className="slider-container">
            {/* Left Arrow */}
            <button className="nav-arrow left" onClick={() => setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)}>
              <svg className="arrow-icon" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
            </button>

            {/* Project Cards */}
            {getVisibleProjects().map((projectIndex, i) => {
              const project = projects[projectIndex];
              return (
                <div
                  key={projectIndex}
                  className={`project-card ${hoveredIndex === i ? 'show-overlay' : ''}`}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => setHoveredIndex(i === hoveredIndex ? null : i)} // For mobile tap
                >
                  <img src={project.image} alt={project.title} className="card-image" />
                  <div className="card-overlay">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-category">{project.category}</p>
                  </div>
                </div>
              );
            })}

            {/* Right Arrow */}
            <button className="nav-arrow right" onClick={() => setCurrentIndex((prev) => (prev + 1) % projects.length)}>
              <svg className="arrow-icon" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>

          <div className="pagination-dots">
            {projects.map((_, index) => (
              <button key={index} onClick={() => setCurrentIndex(index)} className={`dot-btn ${index === currentIndex ? 'active' : ''}`} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PortfolioSlider;
