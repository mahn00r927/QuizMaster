import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-page">
      <section className="contact">
        <h1 className="heading">Contact Us</h1>
        <input type="text" placeholder="Enter your name" className="msg" />
        <input type="email" placeholder="Enter your email"  className="msg"/>
        <textarea placeholder="Write your message" className="msg" id="area"></textarea>
        <button type="submit" className="msgBtn" onClick={()=>
          {
            alert("Your Message Have Been Sent ")
          }
        }>Send Message</button>
        <h2>Follow Us</h2>
        <p>Email: support@quizapp.com</p>
        <p>Phone: +123 456 7890</p>
      </section>
    </div>
  );
};

export default Contact;
