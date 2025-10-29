import React, { useState } from "react";
import { useNavigate } from "react-router";

export default function User() {
  const [name,setName]=useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
const handleUser=(event)=>{
  event.preventDefault();
if(!name||!email||!password){
setMessage(alert("All fields are required"));
return;
}
const users=JSON.parse(localStorage.getItem("users")||"[]");
const exist =users.find((u)=>u.email===email);
if(exist){
  setMessage(alert("Email already registered"));
  return;
}
const newUser={name,email,password}
users.push(newUser);
localStorage.setItem("users", JSON.stringify(users));
localStorage.setItem("currentUser",email);
setMessage(alert("Registration successful! Redirecting..."))
setTimeout(()=>navigate("/account"),2000);
};

  return (
      <div className="container2">
        <div className="User1">Register</div>
         {message && <p className="error2">{message}</p>}
        <div className="User2">Name</div>
        <input
          type="text"
          onChange={(event)=>setName(event.target.value)}
          placeholder="Enter your name"
          className="User3"
          required
        />
        <div className="User4">Email</div>
        <input
          type="text"
           onChange={(event)=>setEmail(event.target.value)}
          placeholder="Enter your email"
          className="User5"
          required
        />
        <div className="User6">Password</div>
        <input
          type="password"
           onChange={(event)=>setPassword(event.target.value)}
          placeholder="Enter your password"
          className="User7"
          required
        />
        <button type="submit" onClick={handleUser} className="User8">
          Register
        </button>
       <form onChange={handleUser}></form>
        
      </div>
  

  )
}