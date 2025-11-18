import React, { useEffect, useState } from "react";

const contents = [
  {
    title: (
      <>
        Custom <span className="text-info">Tailoring</span> for the  <span className="text-warning">perfect fit</span>
      </>
    ),
    text: "At Rachael Tailors, we craft elegant, bespoke outfits that reflect your unique style. From formal wear to casual attire, every stitch is made with precision."
  },
  {
    title: (
      <>
        Elegant <span className="text-info">Designs</span> for every <span className="text-warning">occasion</span>
      </>
    ),
    text: "Whether it's weddings, corporate wear, or casual outfits, we bring your vision to life with creativity and expert craftsmanship."
  },
  {
    title: (
      <>
        Perfect <span className="text-info">Measurements</span> Every Time <span className="text-warning">for Accuracy</span>
      </>
    ),
    text: "We guarantee the perfect fit through professional measurements, quality fabrics, and attention to detail."
  },
];

const HeroSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // start fade-out
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % contents.length);
        setFade(true); // fade-in new text
      }, 800); // match CSS fade duration
    }, 8000); // change slides every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <div className="container mx-auto px-4 py-12">
        <div className="row align-items-center min-vh-100">
          
          {/* LEFT: Sliding Text */}
          <div className="col-lg-6 col-md-12 mb-5 mb-lg-0">
            <p className="text-danger text-uppercase fw-semibold mb-3">
              WELCOME TO RACHAEL TAILORS
            </p>

            <div
              className={`transition-opacity ${
                fade ? "opacity-100" : "opacity-0"
              }`}
              style={{
                transition: "opacity 0.4s ease-in-out",
              }}
            >
              <h1 className="display-3 fw-bold mb-4">
                {contents[index].title}
              </h1>

              <p className="text-muted mb-4 fs-5">{contents[index].text}</p>
            </div>

            <div className="d-flex flex-wrap gap-3 align-items-center mt-4">
              <button className="btn btn-info btn-lg text-white rounded-pill px-4">
                Book Your Appointment
              </button>

              <a
                href="tel:010-020-0340"
                className="btn btn-light btn-lg rounded-pill px-4 d-flex align-items-center justify-content-center"
              >
                010-020-0340
              </a>
            </div>

            {/* Pagination Indicators */}
            <div className="d-flex gap-3 mt-5">
              {contents.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: "40px",
                    height: "4px",
                    backgroundColor: i === index ? "#dc3545" : "#dee2e6",
                  }}
                ></div>
              ))}
            </div>
          </div>

          {/* RIGHT: Fixed Image With Organic Shape */}
          <div className="col-lg-6 col-md-12 position-relative">
            <div
              className="position-absolute"
              style={{
                width: "200px",
                height: "200px",
                backgroundColor: "#e3f2fd",
                borderRadius: "50%",
                top: "-50px",
                left: "-50px",
                zIndex: 0,
              }}
            ></div>

            <div
              className="position-absolute"
              style={{
                width: "150px",
                height: "150px",
                backgroundColor: "#ffebee",
                borderRadius: "50%",
                bottom: "100px",
                left: "50px",
                zIndex: 0,
                opacity: 0.6,
              }}
            ></div>

            <div
              className="position-relative"
              style={{
                zIndex: 1,
                padding: "20px",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "30px",
                  right: "0",
                  width: "95%",
                  height: "95%",
                  backgroundColor: "#ffccbc",
                  borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
                  zIndex: -1,
                }}
              ></div>

              <div
                style={{
                  borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
                  overflow: "hidden",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                }}
              >
                <img
                  src="https://plus.unsplash.com/premium_photo-1674273913335-e2afec3f45fd?w=600&auto=format&fit=crop&q=60"
                  alt="Tailoring"
                  className="w-100 h-100"
                  style={{ objectFit: "cover", height: "600px" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
