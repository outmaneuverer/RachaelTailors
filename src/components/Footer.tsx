import React from 'react';

const Footer: React.FC = () => {
  return (
    <>
      <style>{`
        .footer {
          background: #1f1f1f;
          color: #fff;
          padding: 50px 20px;
          text-align: center;
        }

        .footer h3 {
          font-size: 2rem;
          margin-bottom: 20px;
          font-weight: bold;
        }

        .footer p {
          font-size: 0.95rem;
          margin-bottom: 20px;
          color: #ccc;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .social-links a {
          color: #ff6b6b;
          text-decoration: none;
          font-weight: bold;
          padding: 8px 15px;
          border: 1px solid #ff6b6b;
          border-radius: 25px;
          transition: all 0.3s ease;
        }

        .social-links a:hover {
          background: #ff6b6b;
          color: #fff;
          transform: scale(1.05);
        }

        .footer-bottom {
          border-top: 1px solid #444;
          padding-top: 15px;
          font-size: 0.85rem;
          color: #aaa;
        }

        @media (max-width: 767px) {
          .social-links {
            gap: 10px;
          }
        }
      `}</style>

      <footer className="footer">
        <h3>Rachael Collections</h3>
        <p>Follow us on social media to keep up with our latest fashion projects!</p>

        <div className="social-links">
          <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer">TikTok</a>
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>

        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} Tailor's Studio. All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default Footer;
