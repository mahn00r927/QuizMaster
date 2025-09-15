import React, { useState, useEffect } from "react";
import "./Design.css";
import QuizReport from "./Result";
const GK_Quiz = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(20);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showReport, setShowReport] = useState(false);
  const [timeTaken, setTimeTaken] = useState([]);


  const questions = [
    {
        question: "Who was the first person to step on the moon?",
        options: ["Buzz Aldrin", "Neil Armstrong", "Michael Collins", "Yuri Gagarin"],
        correctAnswer: 1,
      },
      {
        question: "What is the capital city of Japan?",
        options: ["Seoul", "Beijing", "Tokyo", "Osaka"],
        correctAnswer: 2,
      },
      {
        question: "Who invented the telephone?",
        options: ["Nikola Tesla", "Thomas Edison", "Alexander Graham Bell", "James Watt"],
        correctAnswer: 2,
      },
      {
        question: "What is the largest country in the world by area?",
        options: ["China", "United States", "Russia", "Canada"],
        correctAnswer: 2,
      },
      {
        question: "Which planet is known as the 'Red Planet'?",
        options: ["Earth", "Venus", "Mars", "Jupiter"],
        correctAnswer: 2,
      },
      {
        question: "In what year did World War II end?",
        options: ["1940", "1942", "1945", "1950"],
        correctAnswer: 2,
      },
      {
        question: "Who wrote the play 'Romeo and Juliet'?",
        options: ["William Shakespeare", "George Orwell", "Mark Twain", "Charles Dickens"],
        correctAnswer: 0,
      },
      {
        question: "Which element has the chemical symbol 'O'?",
        options: ["Gold", "Oxygen", "Osmium", "Ozone"],
        correctAnswer: 1,
      },
      {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correctAnswer: 3,
      },
  ];

  const formatTime = (seconds) => {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };
  useEffect(() => {
    if (timer > 0 && !isTimeUp && !showReport) { 
      const interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else if (timer === 0 && !showReport) { 
      setIsTimeUp(true);
      setTimeout(nextQuestion, 1000);
    }
  }, [timer, showReport]); 
  

  const nextQuestion = () => {
    setTimeTaken((prev) => [...prev, 20 - timer]); 
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setTimer(20); 
      setIsTimeUp(false);
    } else {
      setShowReport(true);
    }
  };

  const handleAnswer = (index) => {
    const isCorrect = index === questions[currentQuestionIndex].correctAnswer;
    setUserAnswers((prev) => [
      ...prev,
      {
        question: questions[currentQuestionIndex].question,
        userAnswer: questions[currentQuestionIndex].options[index],
        correctAnswer:
          questions[currentQuestionIndex].options[
            questions[currentQuestionIndex].correctAnswer
          ],
        isCorrect,
      },
    ]);
    if (isCorrect) {
      setScore(score + 1);
    }
    nextQuestion();
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswers([]);
    setTimer(20);
    setTimeTaken([]); 
    setShowReport(false);
  };

  if (showReport) {
    const totalTime = timeTaken.reduce((a, b) => a + b, 0); 
    return (
      <QuizReport
        score={score}
        totalQuestions={questions.length}
        userAnswers={userAnswers}
        totalTime={totalTime} 
        onRetry={handleRetry}
      />
    );
  }
  return (
    <div className="page">
      <div className="timer">
      <h2>Timer: {formatTime(timer)}</h2>
        {/* <h2>Score: {score}</h2> */}
      </div>
      <div className="quiz_container ">
        <h1 className="Title">General Knowledge Quiz</h1>
        <h2>Question {currentQuestionIndex + 1} of {questions.length}</h2>
        <div id="question">
          <h2>{questions[currentQuestionIndex].question}</h2>
        </div>
        {questions[currentQuestionIndex].options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(index)}
            className="option-btn"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GK_Quiz;
