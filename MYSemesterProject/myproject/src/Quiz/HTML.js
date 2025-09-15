import React, { useState, useEffect } from "react";
import QuizReport from "./Result";
import "./Design.css";

const HTMLQuiz = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(20);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showReport, setShowReport] = useState(false);
  const [timeTaken, setTimeTaken] = useState([]);

  const questions = [
    {
      question:
        "Which of the following is the correct way to start an HTML document?",
      options: [
        "<html><head><body></body></head></html>",
        "<html><head><body></html></head></body>",
        "<html><body><head></body></html>",
        "<html><head><body></html>",
      ],
      correctAnswer: 0,
    },
    {
      question: "How do you define a submit button in an HTML form?",
      options: [
        '<button type="submit">Submit</button>',
        '<input type="button" value="Submit">',
        '<form submit="submit()">Submit</form>',
        '<input type="submit" value="Submit">',
      ],
      correctAnswer: 3,
    },
    {
      question: "How do you link to an external website in HTML?",
      options: [
        '<a href="www.example.com">Link</a>',
        '<link href="www.example.com">Link</link>',
        '<a src="www.example.com">Link</a>',
        '<a href="http://www.example.com">Link</a>',
      ],
      correctAnswer: 3,
    },
    {
      question: "How do you insert an image in HTML?",
      options: [
        '<img src="image.jpg" alt="description">',
        '<image src="image.jpg" alt="description">',
        '<img href="image.jpg" alt="description">',
        '<img="image.jpg" alt="description">',
      ],
      correctAnswer: 0,
    },
    {
      question: "How do you define a table row in HTML?",
      options: ["<tr>", "<td>", "<th>", "<table>"],
      correctAnswer: 0,
    },
    {
      question: "What is the correct HTML element to define an unordered list?",
      options: ["<ol>", "<ul>", "<list>", "<dl>"],
      correctAnswer: 1,
    },
    {
      question: "What is the difference between <div> and <span> in HTML?",
      options: [
        "<div> is inline and <span> is block-level",
        "<div> is block-level and <span> is inline",
        "<div> and <span> are both inline",
        "<div> and <span> are both block-level",
      ],
      correctAnswer: 1,
    },
    {
      question: "What is the purpose of the <meta> tag in HTML?",
      options: [
        "To include external scripts",
        "To provide metadata about the HTML document",
        "To define links",
        "To style the page",
      ],
      correctAnswer: 1,
    },
    {
      question: "How do you add an audio file in HTML?",
      options: [
        '<audio src="audio.mp3"></audio>',
        '<audio file="audio.mp3"></audio>',
        '<audio link="audio.mp3"></audio>',
        '<audio="audio.mp3"></audio>',
      ],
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
        {/* <h2>Score: {score}</h2> */}
      </div>
      <div className="quiz_container">
        <h1 className="Title">HTML Quiz</h1>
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

export default HTMLQuiz;
