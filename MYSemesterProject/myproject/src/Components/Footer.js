import "./Footer.css";
export function Footer() {
  return (
    <>
      <footer className="foot">
        <h3 className="copy">&copy; 2024 Quiz Master. All Rights Reserved</h3>
        <section className="images">
          <div
            className="img"
            id="call"
            onClick={() => {
              window.location.href = "/contact";
            }}
          ></div>
          <div
            className="img"
            id="facebook"
            onClick={() => {
              window.location.href = "https://www.facebook.com/";
            }}
          ></div>
          <div
            className="img"
            id="linkedin"
            onClick={() => {
              window.location.href = "https://www.linkedin.com/";
            }}
          ></div>
          <div
            className="img"
            id="instagram"
            onClick={() => {
              window.location.href = "https://www.instagram.com/";
            }}
          ></div>
        </section>
      </footer>
    </>
  );
}
