import "./Guides.css";
export function Guidlines() {
  return (
    <>
      <div id="container">
        <div className="guidePage">
          <h1 id="PageTitle">GuideLines For Quiz</h1>
          <ul id="list" type="none">
            <li>1. Read each question carefully.</li>
            <li>2. You cannot go back to a previous question.</li>
            <li>3. Make sure to answer every question.</li>
            <li>4. You have a limited time for each question.</li>
            <li>5. Once you submit, your score will be final.</li>
          </ul>
          <button id="btn" onClick={()=>
            {
                window.location.href='/category'
            }
          }>
            Start Quiz
          </button>
        </div>
      </div>
    </>
  );
}
