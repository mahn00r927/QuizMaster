import React from "react";
import './Help.css'
const Help = () => {
  return (
    <div className="help-page">
      <h1>Help & Support</h1>
      <h2 className="play">How to Play?</h2>
      <p className="lines">
        1. Select a category and difficulty level. <br />
        2. Answer each question within the given time limit. <br />
        3. View your score and report after completing the quiz.
      </p>
      <h2 >FAQs</h2>
      <p className="lines"><strong>Q:</strong> Can I retry the quiz? <br /><strong>A:</strong> Yes, you can retry as many times as you like.</p>
      <p className="lines"><strong>Q:</strong> How is the score calculated? <br /><strong>A:</strong> Each correct answer adds to your total score.</p>
      <h2>Technical Support</h2>
      <p>If you face any issues, please contact us at support@quizapp.com.</p>
      <h2>Feedback</h2>
      <p>
        We value your feedback! Please send us your suggestions using the
        contact form.
      </p>
    </div>
  );
};

export default Help;
