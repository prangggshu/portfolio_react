import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Hero.css';

const Hero = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="hero" ref={ref}>
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.div className="hero-image" variants={itemVariants}>
          <div className="image-container">
            <img 
              src="/images/profile.png" 
              alt="Prangshu Mondal" 
              className="profile-image"
            />
            <div className="image-glow"></div>
          </div>
        </motion.div>

        <motion.div className="hero-text" variants={itemVariants}>
          <motion.span 
            className="greeting"
            variants={itemVariants}
          >
            👋 Hello, I'm
          </motion.span>
          
          <motion.h1 
            className="hero-title"
            variants={itemVariants}
          >
            <span className="name-highlight">Prangshu Mondal</span>
          </motion.h1>
          
          <motion.div 
            className="role-container"
            variants={itemVariants}
          >
            <span className="role-text">Software Engineer</span>
            <div className="typing-cursor"></div>
          </motion.div>
          
          <motion.p 
            className="hero-description"
            variants={itemVariants}
          >
            A passionate software engineer with a strong background in Computer Science, 
            building clean, responsive, and scalable web applications.
          </motion.p>
          
          <motion.div 
            className="hero-actions"
            variants={itemVariants}
          >
            <motion.a
              href="mailto:m.prangshu05@gmail.com"
              className="contact-chip"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="material-symbols-outlined">mail</span>
              <span>m.prangshu05@gmail.com</span>
            </motion.a>
            
            <motion.a
              href="tel:+918670272200"
              className="contact-chip"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="material-symbols-outlined">call</span>
              <span>+91 8670272200</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;