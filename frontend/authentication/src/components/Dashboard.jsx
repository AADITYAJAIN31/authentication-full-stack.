import { useState } from "react";
import image1 from '../assets/security.jpeg'
import { Link } from "react-router-dom";
function Dashboard(){
    const username = localStorage.getItem("username");
    const handleDelete = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.delete("http://localhost:5000/delete");
      alert(res.data.msg);
    } catch (err) {
      alert("Error deleting enquiry");
    }
  };
    return(
        <>
        <form onSubmit={handleDelete} className="header-form">
            <img src={image1} alt="security" className="logo-img" />
            <h1 className="app-title">Secure App</h1>
            <h2 className="dashboard-title">Dashboard</h2>
            <h3 className="username-display">{username}</h3>
            <button type="submit" className="logout-button">
                <Link to="/">Logout</Link>
            </button>
        </form>
        
        <h3 className="welcome-heading">Welcome to your dashboard</h3>
        <p className="welcome-text">Hello, {username}! you have successfully logged in.</p>
        
        <div className="stats-container">
            <div className="stat-card">
                <div className="stat-info">
                    <h3 className="stat-title">Total Users</h3>
                    <p className="stat-description">Active members</p>
                </div>
                <strong className="stat-value">127</strong>
            </div>
            
            <div className="stat-card">
                <div className="stat-info">
                    <h3 className="stat-title">Security</h3>
                    <p className="stat-description">System uptime</p>
                </div>
                <strong className="stat-value">99.9%</strong>
            </div>
            
            <div className="stat-card">
                <div className="stat-info">
                    <h3 className="stat-title">Authentication</h3>
                    <p className="stat-description">Enabled protection</p>
                </div>
                <strong className="stat-value">2FA</strong>
            </div>
        </div>
        </>
    )
}
export default Dashboard;
