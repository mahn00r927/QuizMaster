import React from "react";
import './About.css'

const About = () => {
  return (
    <div className="about-page">
      <h1 className="about">About Quiz Master</h1>
      <p className="para">
        Our Quiz App is designed to make learning fun and interactive. It helps
        you test your knowledge in various categories with time-based quizzes.
      </p>
      <h2 className="features">Features</h2>
      <ul >
        <li>Wide range of quiz categories.</li>
        <li>Different difficulty levels.</li>
        <li>Score tracking and reports.</li>
      </ul>
      <h2 className="Creator">About the Creator</h2>
      <p className="C_para">
        This quiz app is proudly created by Mahnoor, a passionate developer
        dedicated to making learning fun and interactive.
      </p>
      <h2 className="Motivation">Motivation</h2>
      <p className="C_para">
        The idea behind this app is to create a platform for self-assessment and
        knowledge improvement.
      </p>
    </div>
  );
};

export default About;
