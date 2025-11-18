import React, { useState, useEffect } from 'react';

const TailorStatsSection = () => {
  const [counts, setCounts] = useState({ dresses: 0, repairs: 0, clients: 0 });

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const targets = { dresses: 850, repairs: 420, clients: 300 };
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounts({
        dresses: Math.floor(targets.dresses * progress),
        repairs: Math.floor(targets.repairs * progress),
        clients: Math.floor(targets.clients * progress)
      });

      if (currentStep >= steps) {
        setCounts(targets);
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css');

        .stats-section {
          background: linear-gradient(135deg, #fff7f7 0%, #fff 100%);
          padding: 80px 0;
          overflow: hidden;
        }

        .image-wrapper {
          position: relative;
        }

        .blob-shape {
          position: relative;
          width: 100%;
          max-width: 600px;
          height: 500px;
          overflow: hidden;
          clip-path: polygon(
            30% 0%, 70% 0%, 100% 0%, 100% 70%,
            90% 85%, 70% 100%, 30% 100%,
            10% 85%, 0% 70%, 0% 30%
          );
          background: linear-gradient(135deg, #ffe6e6 0%, #ffd9c2 100%);
          box-shadow: 0 20px 60px rgba(0,0,0,0.1);
        }

        .blob-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .coral-border {
          position: absolute;
          top: -10px;
          right: -10px;
          width: 100%;
          height: 100%;
          border: 4px solid #ff8d7b;
          border-radius: 50% 45% 35% 60% / 50% 60% 40% 55%;
          pointer-events: none;
          opacity: 0.5;
        }

        .content-section {
          padding-left: 40px;
        }

        .main-heading {
          font-size: 2.8rem;
          font-weight: bold;
          line-height: 1.3;
          margin-bottom: 1.5rem;
        }

        .text-blue {
          color: #0ea5e9;
        }

        .text-coral {
          color: #ff6b6b;
        }

        .description-text {
          font-size: 1.1rem;
          color: #4b5563;
          line-height: 1.7;
          margin-bottom: 3rem;
        }

        .stats-container {
          display: flex;
          gap: 60px;
          flex-wrap: wrap;
        }

        .stat-item {
          text-align: left;
          flex: 1;
          min-width: 150px;
        }

        /* ICONS — tailor themed */
        .stat-icon {
          width: 50px;
          height: 50px;
          margin-bottom: 1rem;
        }

        .icon-thread, .icon-needle, .icon-hanger {
          fill: none;
          stroke: #ff6b6b;
          stroke-width: 2;
        }

        .stat-number {
          font-size: 4rem;
          font-weight: bold;
          color: #1f2937;
          line-height: 1;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 1.1rem;
          color: #ff6b6b;
          font-weight: 500;
          margin-bottom: 1rem;
        }

        .stat-description {
          font-size: 0.95rem;
          color: #6b7280;
          line-height: 1.6;
        }

        @media (max-width: 992px) {
          .content-section {
            padding-left: 0;
            margin-top: 40px;
          }

          .main-heading {
            font-size: 2rem;
          }

          .stats-container {
            gap: 40px;
          }
        }

        @media (max-width: 768px) {
          .stat-item {
            min-width: 100%;
          }
        }
      `}</style>

      <section className="stats-section">
        <div className="container">
          <div className="row align-items-center">

            {/* Left Image */}
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="image-wrapper">
                <div className="blob-shape">
                  <img 
                    src="https://images.unsplash.com/photo-1660695828374-4ff51ac9df5d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGFpbG9yaW5nJTIwYWZyaWNhbiUyMHdlYXJ8ZW58MHx8MHx8fDA%3D"
                    alt="Tailor at work"
                    className="blob-image"
                  />
                </div>
                <div className="coral-border"></div>
              </div>
            </div>

            {/* Right Content */}
            <div className="col-lg-6">
              <div className="content-section">
                <h2 className="main-heading">
                  Quality Tailoring With <span className="text-blue">Perfect Fit</span>  
                  & <span className="text-coral">Professional Craftsmanship</span>
                </h2>

                <p className="description-text">
                  At <strong>Rachael Tailors</strong>, we bring your fashion ideas to life —
                  from custom dresses to suit adjustments, repairs, and modern African wear.
                  Every stitch is made with precision, passion, and creativity.
                </p>

                {/* Stats */}
                <div className="stats-container">

                  {/* Dresses */}
                  <div className="stat-item">
                    <svg className="stat-icon" viewBox="0 0 50 50">
                      <path d="M20 5 L30 5 L35 20 L25 45 L15 20 Z" className="icon-thread"/>
                      <circle cx="25" cy="12" r="3" className="icon-thread"/>
                    </svg>
                    <div className="stat-number">{counts.dresses}</div>
                    <div className="stat-label">Dresses Sewn</div>
                    <p className="stat-description">Beautiful custom outfits stitched with elegance.</p>
                  </div>

                  {/* Repairs */}
                  <div className="stat-item">
                    <svg className="stat-icon" viewBox="0 0 50 50">
                      <path d="M10 30 L40 15" className="icon-needle"/>
                      <circle cx="10" cy="30" r="3" className="icon-needle"/>
                      <circle cx="40" cy="15" r="3" className="icon-needle"/>
                    </svg>
                    <div className="stat-number">{counts.repairs}</div>
                    <div className="stat-label">Repairs Completed</div>
                    <p className="stat-description">From zippers to resizing and full restoration.</p>
                  </div>

                  {/* Happy Clients */}
                  <div className="stat-item">
                    <svg className="stat-icon" viewBox="0 0 50 50">
                      <path d="M15 40 L35 40 L40 20 L25 10 L10 20 Z" className="icon-hanger"/>
                      <circle cx="25" cy="10" r="3" className="icon-hanger"/>
                    </svg>
                    <div className="stat-number">{counts.clients}</div>
                    <div className="stat-label">Happy Clients</div>
                    <p className="stat-description">Satisfied customers who love their new look.</p>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default TailorStatsSection;
