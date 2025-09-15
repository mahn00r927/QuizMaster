import "./category.css";
export function Category() {
  return (
    <>
      <div className="cat-page">
        <div className="category">
          <h1 id="pageTitle">Select Category For Quiz</h1>
          <div className="btn-container">
            <button
              className="options"
              onClick={() => {
                window.location.href = "/grammar";
              }}
            >
              Grammar
            </button>
            <button className="options"
            onClick={() => {
              window.location.href = "/math";
            }}>Maths</button>
            <button
              className="options"
              onClick={() => {
                window.location.href = "/gk";
              }}
            >
              General Knowledge
            </button>
            <button
              className="options"
              onClick={() => {
                window.location.href = "/subCoding";
              }}
            >
              Coding
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
