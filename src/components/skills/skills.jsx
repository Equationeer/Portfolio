// components/Skills/Skills.jsx
import { FaReact, FaNodeJs,FaDatabase,FaHtml5,FaCss3,FaGit, FaGithub} from 'react-icons/fa';
import { SiJavascript, SiTypescript, SiNextdotjs, SiMongodb, SiPostgresql,SiPostman,SiTailwindcss } from 'react-icons/si';
import './skills.css';

const Skills = () => {
  const skills = [
    { name: 'React', icon: <FaReact /> },
    { name: 'CSS3', icon: <FaCss3 /> },
    { name: 'HTML5', icon: <FaHtml5 /> },
    { name: 'JavaScript', icon: <SiJavascript /> },
    { name: 'TypeScript', icon: <SiTypescript /> },
    { name: 'Node.js', icon: <FaNodeJs /> },
    { name: 'MongoDB', icon: <SiMongodb /> },
    { name: 'NextJs', icon: <SiNextdotjs /> },
     { name: 'Postman', icon: <SiPostman/> },
     { name: 'TailwindCss', icon: <SiTailwindcss /> },
      { name: 'Git', icon: <FaGit /> },
      { name: 'GitHub', icon: <FaGithub /> },
  ];

  return (
    <section className="skill section-bg" id="skills">
      <div className="section-content">
      <div className="skills__container">
        <div className="skills__header">
         
          <h2 className="skills__title">Skills & Technologies</h2>
          <p className="skills__intro">
            Technologies and tools I use to bring ideas to life.
          </p>
        </div>

        <div className="skills__grid">
          {skills.map((skill) => (
            <div key={skill.name} className="skills__card">
              <div className="skills__icon">
                {skill.icon}
              </div>
              <div className="skills__content">
                <h3 className="skills__name">{skill.name}</h3>
                
              </div>
            </div>
          ))}
        </div>

        <div className="skills__other">
          <h3 className="skills__other-title">Other Skills</h3>
          <div className="skills__other-list">
            <span className="skills__other-item">Vercel</span>
            <span className="skills__other-item">C++</span>
            <span className="skills__other-item">VsCode</span>
            <span className="skills__other-item">REST APIs</span>
            <span className="skills__other-item">ExpressJs</span>
            <span className="skills__other-item">HLD</span>
            <span className="skills__other-item">DSA</span>
            <span className="skills__other-item">OOPs</span>
            {/* <span className="skills__other-item">Agile/Scrum</span> */}
            <span className="skills__other-item">UI/UX Design</span>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Skills;