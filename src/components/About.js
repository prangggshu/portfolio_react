import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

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
    <section className="about" ref={ref}>
      <div className="about-container">
        <motion.div 
          className="about-card"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 className="about-title" variants={itemVariants}>
            About Me
          </motion.h2>
          
          <motion.p className="about-text" variants={itemVariants}>
            Hi! I'm Prangshu Mondal, a Computer Science student at KIIT University and a passionate 
            full-stack web developer. I enjoy building clean, responsive, and scalable web apps using 
            modern tech like React, Node.js, and MongoDB.
          </motion.p>
          
          <motion.p className="about-text" variants={itemVariants}>
            Some of my projects include GreenCart (a MERN e-commerce app), FitSync (a Flask-based ML 
            fitness app), and a Spotify Web Player Clone built with vanilla JavaScript. I'm always 
            learning, coding, and exploring new ideas. Let's build something cool together 🚀
          </motion.p>
          
          <motion.ul className="about-info" variants={containerVariants}>
            <motion.li className="info-item" variants={itemVariants}>
              <span className="material-symbols-outlined">location_on</span>
              <a 
                href="https://maps.app.goo.gl/a4UDgSiwzAQkPQ989" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                West-Bengal, India
              </a>
            </motion.li>
            
            <motion.li className="info-item" variants={itemVariants}>
              <span className="material-symbols-outlined">school</span>
              <a 
                href="https://kiit.ac.in/" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                KIIT University
              </a>
            </motion.li>
            
            <motion.li className="info-item" variants={itemVariants}>
              <svg className="linkedin-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <a 
                href="https://www.linkedin.com/in/prangggshu" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                prangggshu
              </a>
            </motion.li>
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
};

export default About;