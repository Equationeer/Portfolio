// components/Projects/Projects.jsx
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './projects.css';

const Projects = () => {
  const projects = [
    // {
    //   id: 1,
    //   title: "ChatGPT Clone",
    //   description: "Make the chatGPT using the Next.js and API key",
    //   features: "Ask any type of questions it will answer you",
    //   img: "/chatgpt.png",
    //   tags: ["Next.js", "TypeScript", "API", "Tailwind css"],
    //   github: "https://github.com/ravibhushan10/chat-gpt-project",
    //   live: "https://chat-gpt-project-eight.vercel.app/",
    // },
    {
      id: 1,
      title: "FoodRush-Swiggy",
      description: "Food-delivery interface powered by live APIs and interactive JavaScript",
      features: "Dynamic food listings, real-time updates, and seamless frontend interactions",
      img: "/swiggy.png",
      tags: ["HTML", "CSS", "JS"],
      github: "https://github.com/Equationeer/FoodRush",
      live: "https://foodrushhh.netlify.app/",
    },
    {
      id: 2,
      title: "Astrology App",
      description: "Predict your astrology based on your name and DOB",
      features: "Correct input validation",
      img: "/astrology.jpeg",
      tags: ["HTML", "CSS", "JS",],
      github: "https://github.com/Equationeer/Astrology-app",
      live: "https://astrology99.netlify.app/",
    },

     {
      id: 3,
      title: "Tic-Tac-Toe",
      description: "Classic Tic-Tac-Toe game with a modern twist, built using HTML, CSS, and JavaScript.",
      features: "Engaging gameplay with a sleek design, allowing players to challenge themselves or compete against a friend.",
      img: "/Tic-Tac-Toe.png",
      tags: ["HTML", "CSS", "JS",],
      github: "https://github.com/Equationeer/Tic-Tac-Toe",
      live: "https://tic-tac-toe-654.netlify.app/",
    }

  ];

  return (
    <section className="projects section-bg" id="projects">
      <div className="section-content">
      <div className="projects__container">
        <div className="projects__header">
        
          <h2 className="projects__title">Featured Projects</h2>
          <p className="projects__intro">
            Here are some of my recent projects that showcase my skills and expertise.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <div key={project.id} className="projects__card">
              <div className="projects__card-inner">

                {/* FRONT */}
                <div className="projects__card-front">
                  <div className="projects__front-image">
                    <img src={project.img} alt={project.title} />
                  </div>

                  <div className="projects__card-content">
                    <h3 className="projects__card-title">{project.title}</h3>
                    <p className="projects__card-desc">{project.description}</p>

                    <div className="projects__card-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="projects__tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* BACK */}
                <div className="projects__card-back">
                  <h3 className="projects__back-title">Features</h3>

                  <p className="projects__back-features">{project.features}</p>

                  <div className="projects__back-links">
                    <a href={project.github} target="_blank">
                      <FaGithub />
                    </a>
                    <a href={project.live} target="_blank">
                      <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        <div className="projects__cta">
          <a href="https://github.com/Equationeer" className="projects__cta-btn" target="_blank">
            View All Projects
            <FaExternalLinkAlt className="projects__cta-icon" />
          </a>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Projects;
