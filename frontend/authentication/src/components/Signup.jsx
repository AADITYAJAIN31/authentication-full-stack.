import { useState } from "react";
import axios from 'axios';
import { Link } from "react-router-dom";
import image2 from '../assets/person.jpeg'
function Signup(){
    const[name,setname]=useState("");
    const[email,setemail]=useState("");
    const[password,setpassword]=useState("");
    const handlesignup = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/signup", {
        name,
        email,
        password,
      });
      alert(res.data.msg);
    } catch (err) {
      alert("Signup failed");
      setname("");
      setemail("");
      setpassword("");
    }
  };
    return(
        <div className="signup-container">
        <form onSubmit={handlesignup}>
        <img src={image2} alt="network error" /> 
        <h1>Create Account</h1>
        <h2>Join us and start your journey</h2>
            <label htmlFor="Fullname">Full Name</label>
            <input type="text"value={name} onChange={(e) => setname(e.target.value)} placeholder="Enter your name" required />
            <label htmlFor="email">Email Address</label>
            <input type="email" value={email} onChange={(e) => setemail(e.target.value)} placeholder="Enter your email" required />
            <label htmlFor="password">Password</label>
            <input type="password" value={password} onChange={(e) => setpassword(e.target.value)} placeholder="Create a password" required />
            <button type="submit">Create Account</button>
            <p className="signin-link">Already have an account? <Link to="/">Log in</Link></p>
        </form>
        </div>
    )
}
export default Signup;