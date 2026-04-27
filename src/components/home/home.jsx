// components/Hero/Hero.jsx
import { TypeAnimation } from 'react-type-animation';
import { FaDownload, FaArrowRight, FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode,SiCodeforces, SiX } from "react-icons/si";
import './home.css';

const Hero = () => {
  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/AlokkumarGupta-Resume.pdf';
    link.download = 'Alokkumar_Gupta_CV.pdf';
    link.click();
  };

  return (
    <section className="hero section-bg" id="home">
      <div className="section-content">
        <div className="hero__container">
          {/* Left Content */}
          <div className="hero__content">
            <div className="hero__greeting">
              <div className="hero__badge">
                <span className="hero__badge-dot"></span>
                Available for work
              </div>
              <h1 className="hero__intro">
                Hi, I'm <span className="hero__name">Alokkumar Gupta</span>
              </h1>
            </div>

            <div className="hero__titles">
              <h2 className="hero__title">
                <TypeAnimation
                  sequence={[
                    'Full-Stack Developer',
                    2000,
                    'Software Developer',
                    2000,
                    'Problem Solver',
                    2000,
                    'Tech Enthusiast',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="hero__typewriter"
                />
              </h2>
            </div>

            <p className="hero__description">
              I build scalable and impactful solutions by addressing complex system challenges and optimizing overall user experience. I am deeply passionate about learning new technologies and continuously improving my skills to deliver high-quality, efficient, and user-centric products.
            </p>

            <div className="hero__buttons">
              <button 
                className="hero__btn hero__btn--primary"
                onClick={handleDownloadCV}
              >
                <FaDownload className="hero__btn-icon" />
                Download CV
              </button>
              <a href="#projects" className="hero__btn hero__btn--secondary">
                Explore My Work
                <FaArrowRight className="hero__btn-icon" />
              </a>
            </div>

            <div className="hero__social">
              <span className="hero__social-label">Follow me</span>
              <div className="hero__social-icons">
                <a href="https://github.com/Equationeer" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="hero__social-link github">
                  <FaGithub />
                </a>
                <a href="https://www.linkedin.com/in/alokkumar-gupta-bbba39323/" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="hero__social-link linkedin">
                  <FaLinkedin />
                </a>
                <a href="https://leetcode.com/u/Equationeer/" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="hero__social-link leetcode">
                  <SiLeetcode />
                </a>
                <a href="https://codeforces.com/profile/alokkumar568g" 
                     target="_blank" 
                     rel="noopener noreferrer" 
                     className="hero__social-link codeforces">
                   <SiCodeforces />
                </a>
                {/* <a href="https://x.com/Ravibhushan_12" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="hero__social-link twitter">
                  <SiX />
                </a> */}
              </div>
            </div>
          </div>

          {/* Right Side image */}
          <div className="hero__visual">
            <div className="hero__image-wrapper">
              <div className="hero__profile-image-circle">
                <div className="hero__image-glow"></div>
                <div className="hero__image-inner-circle">
                  <img 
                    style={{width:"280px"}}
                    src="/alokimage.jpg"  
                    alt="Alokkumar Gupta"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;