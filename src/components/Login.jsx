import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaGooglePlus } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import "./Login.css"

export default function login() {
  return (
    <div className="container">

      <div className="left">
        <h1>Login to Your Account</h1>
      
        <p>Login using social networks</p>

        <div className="icons">
            <FaFacebook />
            <FaGooglePlus /> 
            <FaLinkedin />
        </div>
        
      <p className="or">or</p>
        <input type="email" placeholder="Email"></input>
        
        <input type="password" placeholder="Password" />
    
        <button className="signin">Signin</button>
      </div>

      <div className="right">
        <h1>New here?</h1><br />
        <p>Sign up and discover a great
        amount of new opportunities!</p>
        <button className="signup">Sign Up</button>
      </div>
    </div>
  );
}
