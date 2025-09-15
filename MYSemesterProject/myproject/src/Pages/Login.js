import { useState } from "react";
import "./LogIn.css";
import Navbar from "../Components/Navbar";
export function LogIn() {
  const [name,setName]=useState('')
  return (
    <>
      <div className="LoginPage">
        <Navbar/>
        <div id="LogIn-container">
          <h1 id="LogInTitle">
          {/* <i className="fa fa-sign-in"></i> */}
          Log In</h1>
          <input type="text" className="inp"  value={name}placeholder="Username or email" onChange={(event)=>
            {
              setName(event.target.value)
            }
          }></input>
          <input type="password" className="inp" placeholder="Password"></input>
          <h3 className="text">Don't have an account ?
            <button className="signUpbtn" onClick={()=>
              {
                window.location.href='/signup'
              }
            }>
              Sign Up
            </button>
          </h3>
          <div className="btn">
            <button className="btns"onClick={()=>
              {
                window.location.href='/guides'
              }
            }>LogIn</button>
            <button className="btns" onClick={()=>
              {
                window.location.href='/'
              }
            }>Exit</button>
          </div>
        </div>
      </div>
    </>
  );
}
