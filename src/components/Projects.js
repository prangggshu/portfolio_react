import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Projects.css';

const Projects = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const projects = [
    {
      id: 1,
      title: "GreenCart",
      subtitle: "Grocery E-Commerce Web App",
      description: "A full-stack MERN e-commerce application with user authentication, shopping cart, payment integration, and admin dashboard.",
      image: "/images/greencart_4x3_v2.png",
      link: "https://greencart-olive-kappa.vercel.app/",
      github: "https://github.com/prangggshu/greencart",
      tech: ["React", "Node.js", "MongoDB", "Express"]
    },
    {
      id: 2,
      title: "todong",
      subtitle: "Your Simple Todo Manager",
      description: "A clean and intuitive todo application with drag-and-drop functionality, categories, and local storage persistence.",
      image: "/images/todong.png",
      link: "https://github.com/prangggshu/todong",
      github: "https://github.com/prangggshu/todong",
      tech: ["JavaScript", "HTML5", "CSS3", "Local Storage"]
    },
    {
      id: 3,
      title: "Spotify Web Player Clone",
      subtitle: "Music Player Web App",
      description: "A pixel-perfect clone of Spotify's web player built with vanilla JavaScript, featuring playlist management and audio controls.",
      image: "/images/image-1.png",
      link: "https://github.com/prangggshu/spotify-clone",
      github: "https://github.com/prangggshu/spotify-clone",
      tech: ["JavaScript", "HTML5", "CSS3", "Web Audio API"]
    },
    {
      id: 4,
      title: "FitSync",
      subtitle: "Workout Recommendation App",
      description: "An ML-powered fitness application that provides personalized workout recommendations based on user preferences and fitness goals.",
      image: "/images/Designer.jpeg",
      link: "https://github.com/prangggshu/flask-workout-recommendation",
      github: "https://github.com/prangggshu/flask-workout-recommendation",
      tech: ["Python", "Flask", "Machine Learning", "Scikit-learn"]
    },
    {
      id: 5,
      title: "DEVFOLIO",
      subtitle: "Personal Portfolio Website",
      description: "A responsive and modern portfolio website showcasing projects, skills, and experience with smooth animations and dark/light theme.",
      image: "/images/devfolio.png",
      link: "https://github.com/prangggshu/Devfolio",
      github: "https://github.com/prangggshu/Devfolio",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"]
    }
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

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="projects" ref={ref}>
      <motion.div 
        className="projects-grid"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            className="project-card"
            variants={cardVariants}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="project-image">
              <img src={project.image} alt={project.title} />
              <div className="project-overlay">
                <div className="project-links">
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <span className="material-symbols-outlined">open_in_new</span>
                  </motion.a>
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </motion.a>
                </div>
              </div>
            </div>
            
            <div className="project-content">
              <span className="project-subtitle">{project.subtitle}</span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="project-tech">
                {project.tech.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;