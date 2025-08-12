import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Resume.css';

const Resume = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const technologies = [
    { name: "HTML5", icon: "/images/html5.svg" },
    { name: "CSS3", icon: "/images/css3.svg" },
    { name: "JavaScript", icon: "/images/javascript-svgrepo-com.svg" },
    { name: "React", icon: "/images/reactjs-svgrepo-com.svg" },
    { name: "Node.js", icon: "/images/node.js.svg" },
    { name: "MongoDB", icon: "/images/mongodb-svgrepo-com.svg" },
    { name: "Express", icon: "/images/express-svgrepo-com.svg" },
    { name: "Python", icon: "/images/python-svgrepo-com.svg" },
    { name: "Java", icon: "/images/java-svgrepo-com.svg" },
    { name: "C", icon: "/images/c-1.svg" },
    { name: "SQL", icon: "/images/sql-database-generic.svg" },
    { name: "GitHub", icon: "/images/github.svg" },
    { name: "VS Code", icon: "/images/VS_code.svg" },
    { name: "TailwindCSS", icon: "/images/tailwindcss-icon-svgrepo-com.svg" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        duration: 0.6
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="resume" ref={ref}>
      <motion.div 
        className="resume-content"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {/* Experience Section */}
        <motion.div className="resume-section" variants={itemVariants}>
          <h2 className="section-title">
            <span className="material-symbols-outlined">work</span>
            Experience
          </h2>
          
          <div className="timeline">
            <motion.div className="timeline-item" variants={itemVariants}>
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>Summer Internship</h3>
                  <span className="company">KIIT University</span>
                  <span className="duration">April 2024 – July 2024</span>
                </div>
                <ul className="timeline-description">
                  <li>Collaborated closely with a professor, attending regular meetings to gain in-depth knowledge of Machine Learning concepts and methodologies</li>
                  <li>Conducted thorough testing of peer-developed applications, ensuring functionality, reliability, and performance</li>
                  <li>Designed and developed a Workout Recommendation Application, applying Machine Learning techniques to deliver personalized fitness plans</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Education Section */}
        <motion.div className="resume-section" variants={itemVariants}>
          <h2 className="section-title">
            <span className="material-symbols-outlined">school</span>
            Education
          </h2>
          
          <div className="timeline">
            <motion.div className="timeline-item" variants={itemVariants}>
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>B.Tech in Computer Science</h3>
                  <span className="company">KIIT University</span>
                  <span className="duration">Aug 2023 – July 2027</span>
                </div>
                <div className="grade">CGPA: 9.12</div>
              </div>
            </motion.div>
            
            <motion.div className="timeline-item" variants={itemVariants}>
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>Higher Secondary in Science</h3>
                  <span className="company">D.A.V. Public School Raniganj</span>
                  <span className="duration">April 2009 – Feb 2023</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Skills Section */}
        <motion.div className="resume-section" variants={itemVariants}>
          <h2 className="section-title">
            <span className="material-symbols-outlined">psychology</span>
            Skills
          </h2>
          
          <motion.div className="skills-grid" variants={containerVariants}>
            <motion.div className="skill-category" variants={itemVariants}>
              <h3>Technical Skills</h3>
              <div className="skill-tags">
                <span className="skill-tag">Full-Stack Development</span>
                <span className="skill-tag">Machine Learning</span>
                <span className="skill-tag">Database Design</span>
                <span className="skill-tag">API Development</span>
                <span className="skill-tag">Responsive Design</span>
              </div>
            </motion.div>
            
            <motion.div className="skill-category" variants={itemVariants}>
              <h3>Soft Skills</h3>
              <div className="skill-tags">
                <span className="skill-tag">Time Management</span>
                <span className="skill-tag">Team Work</span>
                <span className="skill-tag">Adaptability</span>
                <span className="skill-tag">Curiosity</span>
                <span className="skill-tag">Problem Solving</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Technologies Section */}
        <motion.div className="resume-section" variants={itemVariants}>
          <h2 className="section-title">
            <span className="material-symbols-outlined">code</span>
            Technologies
          </h2>
          
          <motion.div 
            className="tech-grid"
            variants={containerVariants}
          >
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                className="tech-item"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <img 
                  src={tech.icon} 
                  alt={tech.name}
                  className="tech-icon"
                  width="28" 
                  height="28"
                />
                <span className="tech-name">{tech.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Resume;