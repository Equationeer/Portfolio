// components/Contact/Contact.jsx
import { useState } from 'react';
import { FaPaperPlane, FaEnvelope, FaPhone, FaMapMarkerAlt, FaUser, FaTag, FaComment } from 'react-icons/fa';
import './contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <section className="contact section-bg" id="contact">
      <div className="section-content">
      <div className="contact__container">
        <div className="contact__header">
       
          <h2 className="contact__title">Get In Touch</h2>
          <p className="contact__intro">
            Have questions about my work? Want to discuss a project? 
            I'm here to help you bring your ideas to life.
          </p>
        </div>

        <div className="contact__wrapper">
          {/* Contact Information */}
          <div className="contact__info">

            <div className="contact__info-card">
              <div className="contact__info-icon">
                <FaEnvelope />
              </div>
              <div className="contact__info-content">
                <h3 className="contact__info-title">Email</h3>
                <p className="contact__info-text">alokkumar568g@gmail.com</p>
                <p className="contact__info-subtext">Typically replies within 24 hours</p>
              </div>
            </div>

            <div className="contact__info-card">
              <div className="contact__info-icon">
                <FaPhone />
              </div>
              <div className="contact__info-content">
                <h3 className="contact__info-title">Phone</h3>
                <p className="contact__info-text">+91 7020859417</p>
                <p className="contact__info-subtext">Mon-Fri from 9am to 6pm</p>
              </div>
            </div>

            <div className="contact__info-card">
              <div className="contact__info-icon">
                <FaMapMarkerAlt />
              </div>
              <div className="contact__info-content">
                <h3 className="contact__info-title">Location</h3>
                <p className="contact__info-text">Pune, India</p>
                <p className="contact__info-subtext">Available for remote work worldwide</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact__form-section">
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="form__row">
                <div className="form__group">
                  <label htmlFor="fullName" className="form__label">
                    Full Name <span className="required">*</span>
                  </label>
                  <div className="input-box">
                    <FaUser className="input-icon" />
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="form__input"
                    />
                  </div>
                </div>

                <div className="form__group">
                  <label htmlFor="email" className="form__label">
                    Email Address <span className="required">*</span>
                  </label>
                  <div className="input-box">
                    <FaEnvelope className="input-icon" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form__input"
                    />
                  </div>
                </div>
              </div>

              <div className="form__row">
                <div className="form__group">
                  <label htmlFor="phone" className="form__label">
                    Phone Number
                  </label>
                  <div className="input-box">
                    <FaPhone className="input-icon" />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form__input"
                    />
                  </div>
                </div>

                <div className="form__group">
                  <label htmlFor="subject" className="form__label">
                    Subject <span className="required">*</span>
                  </label>
                  <div className="input-box">
                    <FaTag className="input-icon" />
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      placeholder="What's this about?"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="form__input"
                    />
                  </div>
                </div>
              </div>

              <div className="form__group full-width">
                <label htmlFor="message" className="form__label">
                  Message <span className="required">*</span>
                </label>
                
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell us more about your inquiry..."
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="form__textarea"
                  ></textarea>
               
              </div>

              <div className="form__submit">
                <button type="submit" className="contact__submit-btn">
                  <span>Send Message</span>
                  <FaPaperPlane className="contact__submit-icon" />
                </button>
                
              </div>
            </form>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Contact;