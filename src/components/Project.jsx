import React from 'react';
import { motion } from 'framer-motion';
import './Projects.css';

const Projects = () => {
  const projects = [
    { 
      title: 'Real-Time Video Analysis (ML)', 
      description: 'A machine learning project that analyzes live video streams in real time to detect and classify objects or activities.' 
    },
    { 
      title: 'E-commerce Platform (Node.js, EJS, Express)', 
      description: 'A full-stack e-commerce web app built using Node.js, Express, and EJS with features like product management, user authentication, and cart functionality.' 
    },
    { 
      title: 'AI-Driven Traffic Violation System', 
      description: 'An intelligent computer vision system that automatically detects and reports traffic rule violations from surveillance footage using deep learning models.' 
    },
  ];

  return (
    <section className="projects" id="projects">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        My Projects
      </motion.h2>

      <div className="project-list">
        {projects.map((proj, idx) => (
          <motion.div
            className="project-card"
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3>{proj.title}</h3>
            <p>{proj.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
