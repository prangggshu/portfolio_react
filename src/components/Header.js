import React from 'react';
import { motion } from 'framer-motion';
import './Header.css';

const Header = ({ theme, toggleTheme }) => {
  return (
    <motion.header 
      className="header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="header-content">
        <motion.div 
          className="logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <img 
            src="/images/Logo_dark.png" 
            alt="Devfolio" 
            className="logo-dark"
            width="145" 
            height="32"
          />
          <img 
            src="/images/Logo_light.png" 
            alt="Devfolio" 
            className="logo-light"
            width="145" 
            height="32"
          />
        </motion.div>
        
        <motion.button
          className="theme-toggle"
          onClick={toggleTheme}
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.3 }}
        >
          <span className="material-symbols-outlined">
            {theme === 'dark' ? 'light_mode' : 'dark_mode'}
          </span>
        </motion.button>
      </div>
    </motion.header>
  );
};

export default Header;