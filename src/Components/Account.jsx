import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Account() {
  const [user, setUser] = useState({});
  const [name, setName] = useState("");
  const [photo, setPhoto]=useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const currentEmail = localStorage.getItem("currentUser");
    const currentUser = users.find((u) => u.email === currentEmail);

    if (!currentUser) {
      navigate("/");
      return;
    }

    setUser(currentUser);
    setName(currentUser?.name || "");
    setEmail(currentUser?.email || "");
     setPassword(currentUser?.password || "");
     setPhoto(currentUser?.photo || "");
  }, [navigate]);

   const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setPhoto(reader.result); // base64 string store karega
    };
    if (file) reader.readAsDataURL(file);
  };
  const handleUpdate = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const updatedUsers = users.map((u) =>
      u.email === user.email ? { ...u, name, password: password || u.password, photo } : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    alert("Account updated successfully!");
  };
const handlePhotoUpload=(e)=>{
    const file=e.target.files[0];
    if(file){
        const reader=new FilePhoto();
        reader.onloaded=()=>{
            setProfilePhoto(reader.result);
            localStorage.setItem("profilePhoto",reader.result);
        };
        reader.readAsDataURL(file);
    }
}
useEffect(()=>{
    const savedPhoto=localStorage.getItem("profilePhoto");
    if(savedPhoto) setProfilePhoto(savedPhoto)
},[]);
  return (
      <div className="container3">
        <div className="acc1">Account Information</div>
<div className="photo-section" />
  <div className="photo-box">
    {photo ? (
      <img src={photo} alt="Profile" />
    ) : (
      <p className="photo-placeholder">No Photo</p>
    )}
  </div>
  <input
    type="file"
    accept="image/*"
    onChange={handlePhotoChange}
    className="photo-input"
  />

        <div className="acc2">Name</div>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="acc3"
          placeholder="Your name"
        />

        <div className="acc4">Email</div>
        <input
          type="email"
          value={user.email || ""}
          disabled
          className="acc5"
          placeholder="Your Email"
        />

        <div className="acc6">Change Password</div>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="acc7"
          placeholder="Your password (optional)"
        />

        <button onClick={handleUpdate} className="acc8">
          Update
        </button>
      </div>

  );
}
