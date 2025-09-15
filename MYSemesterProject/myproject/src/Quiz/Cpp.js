import React, { useState, useEffect } from "react";
import QuizReport from "./Result";
import "./Design.css";
const Cpp_Quiz = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(20);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showReport, setShowReport] = useState(false);
  const [timeTaken, setTimeTaken] = useState([]);
  const questions = [
    {
      question: "What is the output of the following code?                      int x = 5; cout << ++x;",
      options: ["5", "6", "Compilation error", "Undefined Behavior"],
      correctAnswer: 1,
    },
    {
      question: "Which of the following operators is used to access a member of a class using a pointer?",
      options: [".", "->", "*", "&"],
      correctAnswer: 1,
    },
    {
      question: "Which of the following is the correct syntax to declare a function that accepts a parameter and returns an integer?",
      options: ["int function(int x);", "function(int x): int;", "int function(int x) {};", "void function(int x): int;"],
      correctAnswer: 0,
    },
    {
      question: "How do you declare an array of 10 integers in C++?",
      options: ["int arr[10];", "int arr(10);", "array<int, 10> arr;", "int arr = new int[10];"],
      correctAnswer: 0,
    },
    {
      question: "Which of the following defines a class in C++?",
      options: ["class MyClass { };", "MyClass class { };", "struct MyClass { };", "class = MyClass { };"],
      correctAnswer: 0,
    },
    {
      question: "What is the purpose of a constructor in C++?",
      options: ["To destroy the object", "To initialize the object", "To access object data", "To display object data"],
      correctAnswer: 1,
    },
    {
      question: "What does the following code do?\nint a = 10;\nint *ptr = &a;",
      options: ["Initializes a pointer to a random memory location", "Initializes a pointer to the address of a", "Declares a pointer without initializing", "Declares an integer variable"],
      correctAnswer: 1,
    },
    {
      question: "What is the output of the following code?\nclass Base {\npublic:\n    void display() { cout << \"Base Class\"; }\n};\nclass Derived : public Base {\n};\nint main() {\n    Derived d;\n    d.display();",
      options: ["Base Class", "Derived Class", "Compilation Error", "Undefined Behavior"],
      correctAnswer: 0,
    },
    {
      question: "How do you open a file in write mode in C++?",
      options: ["fstream file(\"file.txt\", ios::write);", "ofstream file(\"file.txt\");", "fstream file(\"file.txt\", ios::in);", "ofstream file(\"file.txt\", ios::out);"],
      correctAnswer: 3,
    },
    {
      question: "How do you dynamically allocate memory for an integer in C++?",
      options: ["int *ptr = malloc(sizeof(int));", "int *ptr = new int;", "int *ptr = malloc(sizeof(int) * 1);", "int ptr = new int[10];"],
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
      <div className="quiz_container " >
        <h1 className="Title">C++  Quiz</h1>
        <h2 id="status">Question {currentQuestionIndex + 1} of {questions.length}</h2>
        <div id="question">
          <h3>{questions[currentQuestionIndex].question}</h3>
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

export default Cpp_Quiz;
