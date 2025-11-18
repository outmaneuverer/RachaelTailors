import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    website: ''
  });

  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    alert('Form submitted successfully! Check console for data.');
    // Here you would typically send the data to your backend
    // Reset form
    setFormData({ name: '', surname: '', email: '', website: '' });
  };

  return (
    <div className="contact-section">
      <style>{`
        .contact-section {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 60px 20px;
          position: relative;
          overflow: hidden;
        }

        .blob-left {
          position: absolute;
          top: -100px;
          left: -100px;
          width: 400px;
          height: 400px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50% 40% 60% 50%;
          opacity: 0.15;
          z-index: 1;
        }

        .blob-right-top {
          position: absolute;
          top: 0;
          right: 0;
          width: 500px;
          height: 350px;
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          border-radius: 0 0 0 100%;
          opacity: 0.12;
          z-index: 1;
        }

        .blob-right-bottom {
          position: absolute;
          bottom: -50px;
          right: -150px;
          width: 600px;
          height: 500px;
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          border-radius: 50% 60% 40% 50%;
          opacity: 0.1;
          z-index: 1;
        }

        .content-wrapper {
          position: relative;
          z-index: 2;
          max-width: 1400px;
          margin: 0 auto;
        }

        .main-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 50px;
          text-align: left;
        }

        .main-title .contact-word {
          color: #00b4d8;
        }

        .main-title .html-word {
          color: #ff6b6b;
        }

        .main-title .form-word {
          color: #ff6b6b;
        }

        .map-container {
          background: white;
          border-radius: 20px;
          padding: 0;
          overflow: hidden;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          height: 400px;
          margin-bottom: 30px;
        }

        .map-container iframe {
          width: 100%;
          height: 100%;
          border: none;
        }

        .contact-info {
          display: flex;
          gap: 40px;
          margin-top: 20px;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .icon-circle {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ff6b6b 0%, #ff8787 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 20px;
        }

        .contact-details {
          display: flex;
          flex-direction: column;
        }

        .contact-details span {
          color: #ff6b6b;
          font-size: 14px;
          line-height: 1.6;
        }

        .form-container {
          background: linear-gradient(135deg, rgba(255, 182, 193, 0.3) 0%, rgba(255, 218, 224, 0.3) 100%);
          border-radius: 30px;
          padding: 60px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
        }

        .form-container::before {
          content: '';
          position: absolute;
          top: -50px;
          right: -50px;
          width: 200px;
          height: 200px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 50%;
        }

        .form-container::after {
          content: '';
          position: absolute;
          bottom: -100px;
          left: -100px;
          width: 300px;
          height: 300px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
        }

        .form-inner {
          background: white;
          border-radius: 20px;
          padding: 50px;
          position: relative;
          z-index: 1;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
        }

        .form-group {
          margin-bottom: 25px;
        }

        .form-control {
          border: none;
          border-bottom: 2px solid #e0e0e0;
          border-radius: 0;
          padding: 15px 0;
          font-size: 15px;
          background: transparent;
          transition: all 0.3s ease;
          width: 100%;
        }

        .form-control:focus {
          outline: none;
          border-bottom-color: #ff6b6b;
          background: transparent;
        }

        .form-control::placeholder {
          color: #999;
        }

        .submit-btn {
          background: linear-gradient(135deg, #ff6b6b 0%, #ff8787 100%);
          color: white;
          border: none;
          padding: 15px 50px;
          border-radius: 50px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 5px 15px rgba(255, 107, 107, 0.3);
          margin-top: 20px;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(255, 107, 107, 0.4);
        }

        .submit-btn:active {
          transform: translateY(0);
        }

        @media (max-width: 768px) {
          .main-title {
            font-size: 1.8rem;
          }

          .form-container {
            padding: 30px 20px;
          }

          .form-inner {
            padding: 30px 20px;
          }

          .contact-info {
            flex-direction: column;
            gap: 20px;
          }

          .map-container {
            height: 300px;
          }
        }
      `}</style>

      <div className="blob-left"></div>
      <div className="blob-right-top"></div>
      <div className="blob-right-bottom"></div>

      <div className="content-wrapper">
        <h1 className="main-title">
          Feel Free To <span className="contact-word">Contact</span> Us Via The{' '}
          <span className="html-word">HTML</span>{' '}
          <span className="form-word">Form</span>
        </h1>

        <div className="row">
          <div className="col-lg-6 mb-4">
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.377953707285!2d36.8897!3d-1.2176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMTMnMDMuNCJTIDM2wrA1Myc0OC45IkU!5e0!3m2!1sen!2ske!4v1234567890"
                //allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mwiki Redsoil Street 11 Location"
              ></iframe>
            </div>

            <div className="contact-info">
              <div className="contact-item">
                <div className="icon-circle">
                  📞
                </div>
                <div className="contact-details">
                  <span>010-020-0340</span>
                  <span>090-080-0760</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="icon-circle">
                  ✉️
                </div>
                <div className="contact-details">
                  <span>info@company.com</span>
                  <span>mail@company.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="form-container">
              <div className="form-inner">
                <div className="form-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Surname"
                    name="surname"
                    value={formData.surname}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <input
                    type="url"
                    className="form-control"
                    placeholder="Your Website URL"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

                <button onClick={handleSubmit} className="submit-btn">
                  Submit Request
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;