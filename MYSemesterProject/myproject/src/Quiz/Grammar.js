import React, { useState, useEffect } from "react";
import "./Design.css";
import QuizReport from "./Result";

const QuizApp = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(20);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showReport, setShowReport] = useState(false);
  const [timeTaken, setTimeTaken] = useState([]);

  const questions = [
    {
      question: "Choose the correct synonym for 'abundant':",
      options: ["Scarce", "Sufficient", "Plentiful", "Meager"],
      correctAnswer: 2,
    },
    {
      question: "Which of the following sentences is grammatically correct?",
      options: [
        "She don't like pizza.",
        "She doesn't likes pizza.",
        "She doesn't like pizza.",
        "She don't likes pizza.",
      ],
      correctAnswer: 2,
    },
    {
      question: "Which word is the antonym of 'optimistic'?",
      options: ["Pessimistic", "Hopeful", "Joyful", "Grateful"],
      correctAnswer: 0,
    },
    {
      question:
        "Choose the correct option to complete the sentence: 'I ___ a book.'",
      options: ["reads", "read", "reading", "have read"],
      correctAnswer: 1,
    },
    {
      question: "Which word is the synonym for 'melancholy'?",
      options: ["Happy", "Cheerful", "Sad", "Angry"],
      correctAnswer: 2,
    },
    {
      question:
        "Which of the following sentences is in the past perfect tense?",
      options: [
        "I am eating dinner.",
        "I had eaten dinner.",
        "I will eat dinner.",
        "I eat dinner.",
      ],
      correctAnswer: 1,
    },
    {
      question: "What is the plural of 'cactus'?",
      options: ["Cactuses", "Cacti", "Cactus", "Cactii"],
      correctAnswer: 1,
    },
    {
      question: "Choose the correct sentence:",
      options: [
        "Neither the teacher nor the students was present.",
        "Neither the teacher nor the students were present.",
        "Neither the teacher or the students was present.",
        "Neither the teacher nor the students is present.",
      ],
      correctAnswer: 1,
    },
    {
      question: "Fill in the blank: 'She ___ to the market.'",
      options: ["go", "goes", "is going", "went"],
      correctAnswer: 1,
    },
    {
      question: "Which of the following sentences uses an adjective?",
      options: [
        "He runs fast.",
        "She is happy.",
        "They laugh loudly.",
        "I will eat soon.",
      ],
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
        <h1 className="Title">Grammar Quiz</h1>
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

export default QuizApp;
