import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import "./Result.css";
import { useState } from "react";
const QuizReport = ({
  score,
  totalQuestions,
  userAnswers,
  totalTime,
  onRetry,
}) => {
  const [userRating, setUserRating] = useState(4); // Set default rating to 4
  const [averageRating, setAverageRating] = useState(4); // Initial average rating

  const handleRatingClick = (rating) => {
    setUserRating(rating);
    const newAvg = (averageRating + rating) / 2; // Example calculation
    setAverageRating(newAvg);
  };

  const percentage = (score / totalQuestions) * 100;

  return (
    <div id="report_page">
      <div className="report-container">
        <h1>Quiz Report</h1>

        <div className="progress-circle">
          <CircularProgressbar
            value={percentage}
            text={`${score}/${totalQuestions}`}
            styles={buildStyles({
              textColor: "#fff",
              pathColor: "purple" /* Updated color */,
              trailColor: "#d6d6d6",
            })}
          />
        </div>

        <h2>Total Time Taken: {totalTime} seconds</h2>
        <div id="rating-container">
          <h2>Rate this page:</h2>
          <div id="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`star ${userRating >= star ? "filled" : ""}`} // Fill stars up to default rating
                onClick={() => handleRatingClick(star)}
              >
                ★
              </span>
            ))}
          </div>
          <h3>Average Rating: {averageRating.toFixed(1)} / 5</h3>
        </div>
        <ul type="none">
          {userAnswers.map((answer, index) => (
            <li key={index}>
              <strong id="q">Question {index + 1}:</strong> {answer.question}
              <br />
              <strong>Your Answer:</strong> {answer.userAnswer}{" "}
              {answer.isCorrect ? "✅" : "❌"}
              <br />
              <strong>Correct Answer:</strong> {answer.correctAnswer}
            </li>
          ))}
        </ul>
        <button onClick={onRetry} className="retry">
          Retry Quiz
        </button>
        <button
          className="retry"
          onClick={() => {
            window.location.href = "/category";
          }}
          id="exit"
        >
          Exit
        </button>
      </div>
    </div>
  );
};

export default QuizReport;
