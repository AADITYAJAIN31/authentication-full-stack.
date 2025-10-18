import { useState } from "react";
import axios from 'axios';
import { Link } from "react-router-dom";
import image3 from '../assets/security.jpeg'

function ForgotPassword(){
    const[email,setemail]=useState("");
    const[newpassword,setnewpassword]=useState("");
    const[confirmpassword,setconfirmpassword]=useState("");
    const handlereset = async (e) => {
    e.preventDefault();

    if (newpassword !== confirmpassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await axios.put("http://localhost:5000/forgetpassword", {
        email,
        newpassword,
      });
      alert(res.data.msg);
    } catch (err) {
      alert("Error resetting password");
      setemail("");
      setnewpassword("");
      setconfirmpassword("");
    }
  };
    return(
        <div className="forgot-container">
            <img src={image3} alt="" />
            <h1>Reset Password</h1>
            <h2>Enter your email and new password</h2>
            <form onSubmit={handlereset}>
                <label htmlFor="email">Email Address</label>
                <input type="email" value={email} onChange={(e) => setemail(e.target.value)} placeholder="Enter your email" required />
                <label htmlFor="newpassword">New Password</label>
                <input type="password" value={newpassword} onChange={(e) => setnewpassword(e.target.value)} placeholder="Enter new password" required />
                <label htmlFor="confirmpassword">Confirm Password</label>
                <input type="password" value={confirmpassword} onChange={(e) => setconfirmpassword(e.target.value)} placeholder="Confirm new password" required/>
                <button type="submit">Reset Password</button>
                <p className="back-link">Remember your password? <Link to="/">Sign in</Link></p>
            </form>
        </div>
    )
}
export default ForgotPassword;