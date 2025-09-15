import React, { useState, useEffect } from "react";
import "./Design.css";
import QuizReport from "./Result";

const CSSQuiz = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(20);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showReport, setShowReport] = useState(false);
  const [timeTaken, setTimeTaken] = useState([]);

  const questions = [
    {
      question: "Which CSS property controls the space inside an element?",
      options: ["margin", "padding", "border", "content"],
      correctAnswer: 1,
    },
    {
      question:
        "Which positioning value keeps an element in its normal position?",
      options: ["absolute", "relative", "fixed", "sticky"],
      correctAnswer: 1,
    },
    {
      question:
        "What is the correct CSS rule to center an element horizontally?",
      options: [
        "margin: auto 0;",
        "margin: 0 auto;",
        "text-align: center;",
        "align-items: center;",
      ],
      correctAnswer: 1,
    },
    {
      question: "How do you select an element with the id 'header' in CSS?",
      options: ["#header", ".header", "header", "$header"],
      correctAnswer: 0,
    },
    {
      question: "Which property is used to change the text color in CSS?",
      options: ["font-color", "color", "text-color", "background-color"],
      correctAnswer: 1,
    },
    {
      question: "What is the default value of the position property in CSS?",
      options: ["absolute", "relative", "fixed", "static"],
      correctAnswer: 3,
    },
    {
      question: "What is the correct syntax to apply a border in CSS?",
      options: [
        "border: black 1px solid;",
        "border: 1px black solid;",
        "border: 1px solid black;",
        "border: solid 1px black;",
      ],
      correctAnswer: 2,
    },
    {
      question:
        "How can you add spacing between the text and the border of an element in CSS?",
      options: ["margin", "padding", "border-spacing", "line-height"],
      correctAnswer: 1,
    },
    {
      question: "Which of the following is used to define a CSS class?",
      options: [".className", "#className", "className", "/className"],
      correctAnswer: 0,
    },
    {
      question: "Which CSS property is used to change the font of an element?",
      options: ["font-family", "font-style", "font-weight", "font-size"],
      correctAnswer: 0,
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
      <div className="quiz_container" id="CSS">
        <h1 className="Title">CSS Quiz</h1>
        <h3>
          Question {currentQuestionIndex + 1} of {questions.length}
        </h3>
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

export default CSSQuiz;
