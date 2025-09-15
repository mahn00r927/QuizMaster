import "./category.css";
export function SubCategory() {
  return (
    <>
      <div className="cat-page">
        <div className="category">
          <h1 id="pageTitle">Select Category For Coding</h1>
          <div className="btn-container">
            <button
              className="options"
              onClick={() => {
                window.location.href = "/cpp";
              }}
            >
              Cpp
            </button>
            <button className="options" onClick={() => {
                window.location.href = "/css";
              }}
            >CSS</button>
            <button
              className="options"
              onClick={() => {
                window.location.href = "/java";
              }}
            >
              Java
            </button>
            <button
              className="options"
              onClick={() => {
                window.location.href = "/html";
              }}
            >
              HTML
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
