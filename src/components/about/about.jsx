// components/About/About.jsx
import { FaCode, FaLightbulb, FaRocket } from 'react-icons/fa';
import './about.css';

const About = () => {
  return (
    <section className="about section-bg" id="about">
      <div className="section-content">
      <div className="about__container">
        <div className="about__header">
          <h2 className="about__title">About Me</h2>
          <p className="about__intro">
           I turn complexity into clarity. With a passion for problem-solving and clean design, I build solutions that are both powerful and beautifully engineered.
          </p>
        </div>

        <div className="about__content">
          <div className="about__main">
            {/* Left Side - Info */}
            <div className="about__info">
              <h3 className="about__name">Alokkumar Gupta</h3>
              <div className="about__role">B.Tech in Electronics and Telecommunications</div>
              
              <p className="about__description">
                I’m Alokkumar Gupta, currently pursuing my B.Tech in Electronics and Telecommunications.
                I’m deeply passionate about Artificial Intelligence and have built a strong foundation in Data Structures & Algorithms, Full-Stack Development.
                I’ve worked on multiple software and hardware projects, and one of my hardware innovations .
                I enjoy building impactful tech solutions and continuously expanding my skill set.
              </p>

              {/* Stats Section */}
             
            </div>

            {/* Right Side - Circular Image */}
            <div className="about__image">
              
                
                  <div className="about__image-circle-inner">
                    {/* Replace with your actual image */}
                    <img 
                      src="/alokimage.jpg" 
                      alt="Alokkumar Gupta" 
                      className="about__circular-img"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = 'RB';
                      }}
                    />
                  </div>
                </div>
        
          </div>

          <div className="about__features">
            <div className="about__feature">
              <div className="about__feature-icon">
                <FaCode />
              </div>
              <h4 className="about__feature-title">Sophistication</h4>
              <p className="about__feature-desc">
                Writing maintainable, scalable, and efficient code following best practices.
              </p>
            </div>

            <div className="about__feature">
              <div className="about__feature-icon">
                <FaLightbulb />
              </div>
              <h4 className="about__feature-title">Problem Solving</h4>
              <p className="about__feature-desc">
               Complex problems don’t intimidate me they inspire me.
              </p>
            </div>

            <div className="about__feature">
              <div className="about__feature-icon">
                <FaRocket />
              </div>
              <h4 className="about__feature-title">Accelerated</h4>
              <p className="about__feature-desc">
               Crafting dependable, high-impact solutions with precision and punctuality
              </p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default About;