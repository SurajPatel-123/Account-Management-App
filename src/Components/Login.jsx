import React, { useState } from "react";
import { useNavigate } from "react-router-dom";  // ✅ fixed import

export default function Login() {
const [email,setEmail]=useState("");
const [password,setPasssword]=useState("");
const [message,setMessage]=useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const user = users.find(
      (u)=> u.email===email&& u.password===password
    );
    if(user){
      localStorage.setItem("currentUser", email)
     navigate("/account");
    }else{
      setMessage(alert("Invalid email or password"));
    }
  };

  return (
    
      <div className="container1">
        <div className="login1">Login</div>
        {message && <p className="error">{message}</p>}
     
        <div className="login2">Email</div>
        <input
          type="text"
          placeholder="Enter your email"
          className="login3"
          onChange={(event)=>setEmail(event.target.value)}
          required
        />
        <div className="login4">Password</div>
        <input
        onChange={(event)=>setPasssword(event.target.value)}
          type="password"
          placeholder="Enter your password"
          className="login5"
          required
        />
        <button className="login6" type="submit"  onClick={handleLogin}>
          Login
        </button>
        <a className="login7">Don't have an account?</a>
        <p className="login8" onClick={() => navigate("/user")}>
          Create Account
        </p>
        <form onSubmit={handleLogin} className="login9"></form>
      </div>
  
  );
}
