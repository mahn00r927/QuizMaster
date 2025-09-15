import './Design.css'
import QuizReport from './Result'
import React, { useState, useEffect } from "react";


export function Maths()
{
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [timer, setTimer] = useState(20);
    const [isTimeUp, setIsTimeUp] = useState(false);
    const [userAnswers, setUserAnswers] = useState([]);
    const [showReport, setShowReport] = useState(false);
    const [timeTaken, setTimeTaken] = useState([]);

    const questions = [
        {
          question: "If x + y = 10 and x - y = 4, what is the value of x?",
          options: ["3", "7", "6", "8"],
          correctAnswer: 1,
        },
        {
          question: "Solve for x: 3x + 5 = 20",
          options: ["3", "5", "7", "10"],
          correctAnswer: 2,
        },
        {
          question: "What is the sum of the angles in a triangle?",
          options: ["90°", "180°", "360°", "120°"],
          correctAnswer: 1,
        },
        {
          question: "If a rectangle has a length of 15 and a width of 8, what is its perimeter?",
          options: ["30", "46", "38", "48"],
          correctAnswer: 3,
        },
        {
          question: "What is the value of x in the equation 2x² - 8 = 0?",
          options: ["2", "-2", "±2", "4"],
          correctAnswer: 2,
        },
        {
          question: "If the radius of a circle is 7, what is its circumference? (π = 22/7)",
          options: ["22", "44", "49", "154"],
          correctAnswer: 1,
        },
        {
          question: "Solve: √(121) + √(81)",
          options: ["18", "19", "20", "21"],
          correctAnswer: 2,
        },
        {
          question: "What is the next number in the sequence: 2, 6, 12, 20, 30, ...?",
          options: ["40", "42", "45", "56"],
          correctAnswer: 1,
        },
        {
          question: "If 3 apples cost $12, what is the cost of 5 apples?",
          options: ["$15", "$20", "$18", "$22"],
          correctAnswer: 1,
        },
        {
          question: "A car travels 240 km in 4 hours. What is its average speed?",
          options: ["50 km/h", "60 km/h", "70 km/h", "80 km/h"],
          correctAnswer: 1,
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
      </div>
      <div className="quiz_container">
        <h1 className="Title">Maths Quiz</h1>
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





 

 