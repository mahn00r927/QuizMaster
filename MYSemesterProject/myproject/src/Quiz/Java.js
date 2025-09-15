import { useState, useEffect } from "react";
import QuizReport from "./Result";
import "./Design.css";
const Java_Quiz = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(20);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showReport, setShowReport] = useState(false);
  const [timeTaken, setTimeTaken] = useState([]);

  const questions = [
    {
      question: "What is the output of the following Java code?\nint x = 10;\nSystem.out.println(x++);",
      options: ["10", "11", "Compilation error", "Undefined Behavior"],
      correctAnswer: 0,
    },
    {
      question: "Which keyword is used to inherit a class in Java?",
      options: ["this", "super", "extends", "interface"],
      correctAnswer: 2,
    },
    {
      question: "Which of the following is the correct syntax for a for loop in Java?",
      options: ["for (int i = 0; i < 10; i++)", "for (int i; i < 10; i++)", "for int i = 0; i < 10; i++", "for i = 0; i < 10; i++"],
      correctAnswer: 0,
    },
    {
      question: "How do you declare a 2D array in Java?",
      options: ["int arr[][] = new int[3][3];", "int[] arr[3][3];", "int[][] arr = new int[3,3];", "int arr[3][3] = new int[3][3];"],
      correctAnswer: 0,
    },
    {
      question: "Which of the following is the correct syntax to call a method in Java?",
      options: ["Method.methodName()", "methodName.Method()", "methodName()", "Method.methodName;"],
      correctAnswer: 0,
    },
    {
      question: "Which block of code is used to handle exceptions in Java?",
      options: ["try-catch", "try-finally", "catch-finally", "try-except"],
      correctAnswer: 0,
    },
    {
      question: "Which of the following can be inherited in Java?",
      options: ["Static methods", "Constructors", "Private members", "Final methods"],
      correctAnswer: 0,
    },
    {
      question: "What is method overriding in Java?",
      options: ["Changing the method signature", "Defining multiple methods with the same name but different parameters", "Defining a method in the subclass with the same signature as in the superclass", "Changing the return type of the method"],
      correctAnswer: 2,
    },
    {
      question: "Which keyword is used to define an interface in Java?",
      options: ["interface", "abstract", "class", "implements"],
      correctAnswer: 0,
    },
    {
      question: "How do you create a thread in Java?",
      options: ["Thread t = new Thread();", "Thread t = new Thread(runnable);", "Runnable t = new Thread();", "Thread.start();"],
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
      <div className="quiz_container">
        <h1 className="Title">Java  Quiz</h1>
        <h2>Question {currentQuestionIndex + 1} of {questions.length}</h2>
        <div id="question">
          <h2>{questions[currentQuestionIndex].question}</h2>
        </div>
        {questions[currentQuestionIndex].options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(index)}
            className="option-btn"
            id="java"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Java_Quiz;
