import "./Main.css";
import Navbar from "./Components/Navbar";
import { Footer } from "./Components/Footer";
import { useState } from "react";
export function Main() {
  return (
    <>
     
      <main id="Main-container">
      <Navbar />
        <h1 id="name">Quiz Master</h1>
        <p id="para">
          Welcome to Quiz Master – your ultimate destination for fun, learning,
          and challenge! Explore a wide range of quizzes across exciting
          categories like Coding, Math, Grammar, and more. Test your skills,
          Whether you're here to learn or just have fun, we've got something for
          everyone. Are you ready to put your knowledge to the test? Let the
          quizzing adventure begin!"<br></br>
        </p>
        <button id="Start-btn" onClick={()=>{
          window.location.href="/login"
        }}> 
            Start Quiz
          </button>

          <Footer/>
      </main>
    </>
  );
}
