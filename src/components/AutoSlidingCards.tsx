import React, { useState, useEffect } from 'react';

const ServicesSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const services = [
  {
    image: "https://images.unsplash.com/photo-1634626857321-deb416dcdb00?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHRhaWxvcmluZyUyMGFuZCUyMHRhaWxvciUyMHNob3BzfGVufDB8fDB8fHww",
    title: "Custom Tailoring & Stitching",
    description:
      "Get perfectly fitting clothes crafted with professional precision and attention to detail."
  },
  {
    image: "https://images.unsplash.com/photo-1651935655362-05627ba0116f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fHRhaWxvcmluZyUyMGdvd25zfGVufDB8fDB8fHww",
    title: "Bridal & Wedding Gown Design",
    description:
      "Elegant, handcrafted gowns tailored specifically for your wedding day style and personality."
  },
  {
    image: "https://images.unsplash.com/photo-1580657018950-c7f7d6a6d990?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8dGFpbG9yaW5nJTIwYW5kJTIwdGFpbG9yJTIwc2hvcHN8ZW58MHx8MHx8fDA%3D",
    title: "Suit Tailoring & Adjustments",
    description:
      "Sharp, well-structured suits with expert adjustments for comfort, confidence, and style."
  },
  {
    image: "https://images.unsplash.com/photo-1663043994777-7ed4b4e6cba3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fHRhaWxvcmluZyUyMGFmcmljYW4lMjB3ZWFyfGVufDB8fDB8fHww",
    title: "African Wear & Ankara Designs",
    description:
      "Vibrant, stylish African outfits tailored to your exact taste — Ankara, Kitenge, Dashiki & more."
  },
  {
    image: "https://images.unsplash.com/photo-1630930737762-95fba69e2dad?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDh8fHRhaWxvcmluZyUyMGZpeGVzfGVufDB8fDB8fHww",
    title: "Clothing Repair & Alterations",
    description:
      "Zipper fixes, resizing, patchwork, hemming, button replacement and full garment restoration."
  },
  {
    image: "https://images.unsplash.com/photo-1747605975912-9349d22c6e19?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fHRhaWxvcmluZyUyMGN1cnRhaW5zJTIwYW5kJTIwaG9tZSUyMGZhYnJpY2F0aW9uc3xlbnwwfHwwfHx8MA%3D%3D",
    title: "Curtains & Home Fabric Tailoring",
    description:
      "Custom-made curtains, pillow covers and home textiles that match your interior design perfectly."
  }
];


  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % services.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [services.length]);

  const getPosition = (index: number) => {
    const diff = (index - currentIndex + services.length) % services.length;
    if (diff === 0) return 0; // Left card
    if (diff === 1) return 1; // Center card
    if (diff === 2) return 2; // Right card
    return -1; // Hidden
  };

  return (
    <>
      <style>{`
        @import url('https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css');
        
        body {
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
        }

        .gradient-bg {
          background: linear-gradient(135deg, #fff5f5 0%, #ffffff 50%, #fff7ed 100%);
          min-height: 100vh;
          overflow-x: hidden;
          padding: 60px 20px;
        }

        .decorative-dots {
          position: absolute;
          pointer-events: none;
          opacity: 0.3;
        }

        .dot {
          width: 6px;
          height: 6px;
          background: #fecaca;
          border-radius: 50%;
          position: absolute;
        }

        .header-section {
          text-align: center;
          margin-bottom: 80px;
        }

        .main-title {
          font-size: 3rem;
          font-weight: bold;
          margin-bottom: 1rem;
        }

        .text-cyan {
          color: #06b6d4;
        }

        .text-orange {
          color: #f97316;
        }

        .dim-reflection {
          font-size: 3.5rem;
          font-weight: bold;
          color: #fecaca;
          opacity: 0.25;
          letter-spacing: 0.3em;
          margin-top: 1.5rem;
        }

        .cards-container {
          position: relative;
          height: 520px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .service-card {
          position: absolute;
          width: 340px;
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
          left: 50%;
          top: 0;
        }

        .service-card.pos-0 {
          transform: translateX(-520px) scale(0.85);
          opacity: 0.7;
          z-index: 1;
        }

        .service-card.pos-1 {
          transform: translateX(-170px) scale(1);
          opacity: 1;
          z-index: 3;
        }

        .service-card.pos-2 {
          transform: translateX(180px) scale(0.85);
          opacity: 0.7;
          z-index: 1;
        }

        .service-card.hidden {
          transform: translateX(-900px) scale(0.6);
          opacity: 0;
          z-index: 0;
          pointer-events: none;
        }

        .card {
          border: none;
          border-radius: 1.2rem;
          overflow: hidden;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
          transition: box-shadow 0.3s ease, transform 0.3s ease;
          height: 100%;
        }

        .service-card.pos-1 .card:hover {
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
          transform: translateY(-5px);
        }

        .card-img-wrapper {
          overflow: hidden;
          height: 220px;
          position: relative;
        }

        .card-img-wrapper::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.1) 100%);
          z-index: 1;
        }

        .card-img-top {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .service-card.pos-1 .card:hover .card-img-top {
          transform: scale(1.15);
        }

        .card-body {
          padding: 1.75rem;
          text-align: center;
          background: white;
        }

        .card-title {
          font-size: 1.3rem;
          font-weight: bold;
          color: #1f2937;
          margin-bottom: 1rem;
          line-height: 1.4;
        }

        .card-text {
          font-size: 0.95rem;
          color: #6b7280;
          line-height: 1.6;
        }

        .pagination-dots {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-top: 60px;
        }

        .dot-btn {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #fecaca;
          border: none;
          padding: 0;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dot-btn:hover {
          background: #fca5a5;
        }

        .dot-btn.active {
          width: 32px;
          border-radius: 5px;
          background: #f97316;
        }

        @media (max-width: 992px) {
          .main-title {
            font-size: 2rem;
          }
          
          .dim-reflection {
            font-size: 2rem;
          }

          .cards-container {
            height: 450px;
          }

          .service-card {
            width: 280px;
          }

          .service-card.pos-0 {
            transform: translateX(-420px) scale(0.8);
          }

          .service-card.pos-1 {
            transform: translateX(-140px) scale(1);
          }

          .service-card.pos-2 {
            transform: translateX(140px) scale(0.8);
          }
        }
      `}</style>

      <div className="gradient-bg">
        {/* Decorative dots - top left */}
        <div className="decorative-dots" style={{ top: '40px', left: '40px', width: '120px', height: '120px' }}>
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="dot"
              style={{
                top: `${(i % 5) * 24}px`,
                left: `${Math.floor(i / 5) * 24}px`,
              }}
            />
          ))}
        </div>

        {/* Decorative dots - bottom right */}
        <div className="decorative-dots" style={{ bottom: '60px', right: '60px', width: '140px', height: '140px' }}>
          {[...Array(36)].map((_, i) => (
            <div
              key={i}
              className="dot"
              style={{
                top: `${(i % 6) * 23}px`,
                left: `${Math.floor(i / 6) * 23}px`,
              }}
            />
          ))}
        </div>

        <div className="container">
          {/* Header */}
          <div className="header-section">
            <h1 className="main-title">
              We <span className="text-cyan">Provide</span> The Best Service
            </h1>
            <h2 className="main-title">
              With <span className="text-orange">Our Tools</span>
            </h2>
            <div className="dim-reflection">
              OUR SERVICES
            </div>
          </div>

          {/* Cards Container */}
          <div className="cards-container">
            {services.map((service, index) => {
              const position = getPosition(index);
              const posClass = position === -1 ? 'hidden' : `pos-${position}`;

              return (
                <div key={index} className={`service-card ${posClass}`}>
                  <div className="card">
                    <div className="card-img-wrapper">
                      <img 
                        src={service.image} 
                        className="card-img-top" 
                        alt={service.title}
                      />
                    </div>
                    <div className="card-body">
                      <h5 className="card-title">{service.title}</h5>
                      <p className="card-text">{service.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination dots */}
          <div className="pagination-dots">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`dot-btn ${index === currentIndex ? 'active' : ''}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ServicesSlider;