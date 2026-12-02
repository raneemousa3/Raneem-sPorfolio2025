import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './Projects.module.css';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const projectsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (projectsRef.current) {
      observer.observe(projectsRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const projects = [
    {
      id: 11,
      title: 'Safe RL for Autonomous Driving',
      description: 'Working with Dr. Hussein Sibai’s team at WashU, I develop and evaluate camera-based car-following controllers in CARLA. The project combines CNN distance estimation and PID control with reinforcement learning, including Soft Actor-Critic (SAC) and Hamilton-Jacobi reachability-based safety value learning. I compare generalist controllers with specialists trained for different weather and lighting conditions, using context-based selection and conformal prediction to study uncertainty in their safety estimates. Experiments across nine weather and time-of-day combinations track collisions, following-distance error, task completion, and braking interventions.',
      image: '/images/carla-safe-rl.png',
      tags: ['Python', 'PyTorch', 'CARLA', 'Computer Vision', 'Reinforcement Learning', 'SAC', 'Hamilton-Jacobi Reachability', 'Conformal Prediction'],
      link: 'https://github.com/sibai-autonomous-vehicle-team/carla-dreamer-sim'
    },
    {
      id: 10,
      title: 'StillHere — Disaster Recovery Companion',
      description: 'Built with a teammate during a hackathon, StillHere is an early disaster-recovery prototype for organizing household needs and next steps. The Python and SQLite case service provides authenticated sessions, typed disaster intake, auditable updates, and an HTTP API; the browser demo uses a mock service and synthetic data for transparent 14-day financial scenarios. The project includes dependency graph planning with the Strands Agents SDK and Amazon Bedrock, with application hosting on Akamai Cloud.',
      image: '/images/stillhere.svg',
      tags: ['Python', 'SQLite', 'HTTP API', 'JavaScript', 'Financial Planning', 'Strands + Amazon Bedrock', 'Dependency Graph', 'Akamai Cloud Hosting'],
      link: 'https://github.com/ahmad8743/StillHere'
    },
    {
      id: 1,
      title: 'Virtual Fitting Room',
      description: 'An AI-powered virtual fitting room that allows users to try on clothes virtually. Built with computer vision and machine learning to provide a realistic and interactive shopping experience. Features include real-time body measurements, clothing visualization, and personalized recommendations.',
      image: '/images/VFR.jpeg',
      tags: ['AI', 'Computer Vision', 'React', 'Python', 'TensorFlow', '3D Modeling'],
      link: 'https://github.com/raneemousa3/Virtual-Fitting-room'
    },

    {

      id: 2,
      title: 'Yoink!',
      description: 'I co-founded Yoink! with my co-founders at a hackathon, where our team won first place. We later applied for grants and qualified for the finals of SVC competitions. Yoink! is a cross-platform rental marketplace for university students to share textbooks, electronics, and everyday items on campus. Built on Flutter, it supports secure Stripe payments, real-time booking, gamification, and sustainability impact tracking across users and campuses.',
      image: '/images/Yoink.jpg',
      tags: ['Firebase', 'Flutter','Stripe Payments', 'Gamification', 'Sustainability'],
      link: 'https://yoink.green/',
    },
    {

      id: 3,
      title: 'Evra',
      description: 'Built a portfolio-first networking platform for creatives to showcase work, discover peers, and connect with recruiters.',
      image: '/images/evra.jpg',
      tags: [ 'Next.js', 'Typescript', 'Social Platform', 'google OAuth'],
      link: 'https://github.com/raneemousa3/LinkedIn-But-Cooler',
    },
    {

      id: 4,
      title: 'Escra',
      description:  'a team project where we built a Bitcoin-powered escrow system for freelancers, implementing secure payment using blockchain APIs.',
      image: '/images/escra.jpeg',
      tags: ['FastAPI', '','Stripe Payments', 'Gamification', 'Sustainability'],
      link: 'https://github.com/jessaqt/Escra-Backend',
    },
    


    {
      id: 5,
      title: 'Route N Roam',
      description: 'A Java-powered, location-based recommendation engine that blends Tinder-style swiping with Yelp review data and a Pinterest-style feed—letting users discover local restaurants, activities, and self-care spots, save favorites to a wishlist, schedule visits, read reviews, and find and connect with others planning to go to the same place at the same time—all within one intuitive interface.',
      image: '/images/C.png',
      tags: ['Java', 'Location-Based', 'Recommendation', 'Swipe UI', 'Yelp API','MongoDB'],
      link: 'https://github.com/pefflerm/CS-335-Project'
    },
    {
      id: 6,
      title: 'ProfBotix: Math and Programming Tutor Chatbot',
      description: 'Flask web app for math and CS tutoring with step-by-step solutions, practice quizzes, OCR-based problem parsing, and OpenAI-powered contextual explanations.',
      image: '/images/STEMTutorBot.jpeg',
      tags: ['Web App', 'Flask', 'openai', 'Pillow','pytesseract'],
      link: 'https://github.com/raneemousa3/TutorBOTProfbotix'
    },
    {
      id: 7,
      title: 'Online Dresses Shopping Cart & Wishlist',
      description: 'A C++ console-based application simulating an online fashion boutique. Users can add dresses, skirts, tops, and accessories to a shopping cart or wishlist, adjust quantities, and view real-time total cost calculations. The implementation showcases robust object-oriented design—utilizing inheritance and polymorphism—and includes a custom linked-list for dynamic item management.',
      image: '/images/MM.png',
      tags: ['C++17', 'OOP', 'Linked List', 'Inheritance', 'Polymorphism'],
      link: 'https://github.com/raneemousa3/Online-Dresses-shop-Shopping-Cart-and-Wishlist'
    },
    {
      id: 8,
      title: 'Spotify Top Songs Analysis',
      description: 'A Streamlit-powered web app that taps into the Spotify API (via Spotipy) to pull in your most-played tracks and surface their audio features—danceability, energy, valence, and more—through interactive charts. Analyze your listening habits at a glance and get AI-driven song and artist recommendations tailored to your personal taste.',
      image: '/images/SpotifyPersonalRec.png',
      tags: ['Python', 'Spotipy', 'Streamlit', 'Pandas', 'API Integration'],
      link: 'https://github.com/raneemousa3/spotify-top-songs-analysis'
    },
    {
      id: 9,
      title: 'NdLinear vs nn.Linear Performance Comparison',
      description: 'Implemented a "NdLinear" layer to preserve multi-D input structure (text & video) and compared it with a conventional flatten+`nn.Linear` on AG News (text) and UCF-101 (video). Across both tasks—even when integrated with a frozen ResNet-18 backbone—NdLinear achieved lower validation loss and higher accuracy without adding parameters or slowing down training.',
      image: '/images/graphND.jpeg',
      tags: ['PyTorch',  'NDLinear', 'NLP', 'Computer Vision', 'Resnet18'],
      link: 'https://github.com/raneemousa3/ndlinear-vs-nnlinear'
    },
    
    

    

  ];

  return (
    <section 
      ref={projectsRef}
      className={`${styles.projects} ${isVisible ? styles.visible : ''}`}
      id="projects"
    >
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Projects</h2>
        <p className={styles.sectionDescription}>
          A collection of my recent work in AI, software development, and engineering.
        </p>
        
        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <div key={project.id} className={styles.projectCard}>
              <div className={styles.projectImageContainer}>
                <Image
                  src={project.image}
                  alt={project.title}
                  width={400}
                  height={300}
                  className={styles.projectImage}
                  unoptimized
                />
                <div className={styles.projectOverlay}>
                  <a href={project.link} className={styles.projectLink}>
                    View Project
                  </a>
                </div>
              </div>
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                <div className={styles.projectTags}>
                  {project.tags.map((tag, index) => (
                    <span key={index} className={styles.projectTag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects; 
