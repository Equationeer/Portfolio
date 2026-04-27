// components/Footer/Footer.jsx
import { FaGithub, FaLinkedin,FaHeart, FaEnvelope, FaPhone } from 'react-icons/fa';
import './footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer section-bg">
      <div className="section-content">
      <div className="footer__container">
        {/* Top Section */}
        <div className="footer__top">
          

          <div className="footer__grid">

{/* Social Links */}
            <div className="footer__section">
              <h3 className="footer__section-title">Connect With Me</h3>
              <div className="footer__social">
                <div className="social__icons">
                  <a href="https://github.com/Equationeer" target="_blank" rel="noopener noreferrer" className="social__link">
                    <FaGithub />
                    <span className="social__tooltip">GitHub</span>
                  </a>
                  <a href="https://www.linkedin.com/in/alokkumar-gupta-bbba39323/" target="_blank" rel="noopener noreferrer" className="social__link">
                    <FaLinkedin />
                    <span className="social__tooltip">LinkedIn</span>
                  </a>
                  {/* <a href="https://x.com/Ravibhushan_12" target="_blank" rel="noopener noreferrer" className="social__link">
                    <FaTwitter />
                    <span className="social__tooltip">Twitter</span>
                  </a> */}
                </div>
                <p className="social__text">
                  Let's connect and discuss tech, projects, and opportunities.
                </p>
              </div>
            </div>
            
            
            
            {/* Quick Links */}
            <div className="footer__section">
              <h3 className="footer__section-title">Quick Links</h3>
              <ul className="footer__links">
                <li><a href="#home" className="footer__link">Home</a></li>
                <li><a href="#about" className="footer__link">About</a></li>
                <li><a href="#projects" className="footer__link">Projects</a></li>
                <li><a href="#skills" className="footer__link">Skills</a></li>
                <li><a href="#contact" className="footer__link">Contact</a></li>
              </ul>
            </div>

{/* Contact Info */}
            <div className="footer__section">
              <h3 className="footer__section-title">Contact Info</h3>
              <div className="footer__contact">
                <div className="contact__item">
                  <FaEnvelope className="contact__icon" />
                  <span className="contact__text">
      alokkumar568g@gmail.com
    </span>
                </div>
                <div className="contact__item">
                  <FaPhone className="contact__icon" />
                  <span className="contact__text">+91 7020859417</span>
                </div>
              </div>
            </div>
            

            {/* Stay Connected */}
            <div className="footer__section">
              <h3 className="footer__section-title">Stay Connected</h3>
              <div className="footer__cta">
                <p className="cta__text">
                  Let's build something impactful—reach out for collaborations or new opportunities.
                </p>
               
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer__divider"></div>

        {/* Bottom Section */}
        <div className="footer__bottom">
          <div className="footer__copyright">
            <p className="copyright__text">
              Copyright © {currentYear} by <span className="copyright__name">Alokkumar Gupta</span> | All Rights Reserved.
            </p>
          </div>
          
          
        </div>
      </div>
      </div>
    </footer>
  );
};

export default Footer;