import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import image1 from './assets/security.jpeg'
import axios from 'axios'
import Forgetpassword from './components/Forgetpassword'
import Signup from './components/Signup'
import Dashboard from './components/Dashboard'
import { Link} from 'react-router-dom'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signin />} />
        <Route path="/forgetpassword" element={<Forgetpassword />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  )
}
function Signin(){
  const[email,setemail]=useState("");
  const[password,setpassword]=useState("");
  const navigate=useNavigate();
 const handlesignin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/signin", {
        email,
        password,
      });
      if (res.data.status) {
        localStorage.setItem("username", res.data.data.email);
        navigate("/dashboard");
      }
      else{
        alert(res.data.msg);
      }
    } catch (err) {
      alert("Error signing in");
      setemail("");
      setpassword("");
    }
  };

  return(
    <>
    <div className="signin-container">
    <img src={image1} alt="" />
    <h1>Welcome Back</h1>
    <h2>Sign in to continue to your account</h2>
    <form onSubmit={handlesignin}>
      <label htmlFor="email">Email Address</label>
      <input type="email" value={email} onChange={(e) => setemail(e.target.value)} placeholder="Enter your email" required/>
      <label htmlFor="password">Password</label>
      <input type="password" value={password} onChange={(e) => setpassword(e.target.value)} placeholder="Enter your password" required/>
      <div className="remember-forgot">
        <div className="remember-wrapper">
          <input type="checkbox" id="remember" placeholder='Remember me' />
          <label htmlFor="remember">Remember me</label>
        </div>
      <Link to="/forgetpassword" className="forgot-link">Forgot Password?</Link>
      </div>
      <button type="submit">Sign In</button>
    </form>
    <p className="signup-link">Don't have an account? <Link to="/signup">Sign Up</Link></p>
    </div>
    </>
  )
}
export default App;