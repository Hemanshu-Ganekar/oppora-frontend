import { signin } from "../function/authFunction";
import { useDispatch } from "react-redux";
import { useRef } from "react";
import logo from "../assets/logo.png"
import { useNavigate } from "react-router-dom";
const SigninPage = ()=>{
    const redirect = useNavigate();
     const dispatch = useDispatch();
    const usernameField = useRef();
    const passwordField = useRef();
    const emailField = useRef();
    const signinButton = async ()=>{
      await signin(usernameField.current.value,passwordField.current.value,emailField.current.value);
      await redirect("/login")
    }
    return(<>
<div className="bg-gradient-to-br from-black via-[#1A0B33] to-[#6B21FF] ">
    <div className=' h-full w-screen  '>
        <div className="flex items-center gap-3 cursor-pointer pt-10 justify-center mb-4">
           <img src={logo} alt="logo" className="h-15" />
           <h1 className="font-semibold tracking-wide text-3xl text-white">HustleCult</h1>
         </div>
 

    </div>
   
  
  <div className="min-h-screen w-screen flex items-center justify-center font-['Orbitron']">
    
    {/* Main Glass Card */}
    <div className="w-[90%] h-[90%] rounded-3xl bg-white/5 backdrop-blur-2xl flex shadow-2xl border border-white/10">
      
      {/* Left Panel */}
      <div className="w-[50%] px-14 py-12 flex flex-col gap-6">
        

        {/* Title */}
        <h1 className="text-4xl font-bold text-white mt-4">Create Account</h1>
        <p className="text-white/70 text-sm">Signup as Candidate</p>

        {/* Username */}
        <div className="bg-white/10 border border-white/20 rounded-xl flex items-center px-4">
          <span className="text-white/50 text-xl">👤</span>
          <input ref={usernameField} type="text" placeholder="Enter your username"
            className="bg-transparent w-full px-3 py-4 text-white outline-none" />
        </div>

        <div className="bg-white/10 border border-white/20 rounded-xl flex items-center px-4">
          <span className="text-white/50 text-xl">📩</span>
          <input ref={emailField} type="text" placeholder="Enter your email"
            className="bg-transparent w-full px-3 py-4 text-white outline-none" />
        </div>

        {/* Password */}
        <div className="bg-white/10 border border-white/20 rounded-xl flex items-center px-4">
          <span className="text-white/50 text-xl">🔒</span>
          <input ref={passwordField} type="password" placeholder="Enter your password"
            className="bg-transparent w-full px-3 py-4 text-white outline-none" />
        </div>

        {/* Login Button */}
        <button onClick={() => signinButton()}
          className="mt-3 w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90">
          signin →
        </button>

        {/* Sign Up */}
        <p className="text-center text-white/70 mt-2 text-sm">
          Already have an account? <span className="text-white underline cursor-pointer" onClick={()=>{redirect("/login")}}>Login</span>
        </p>
      </div>

      {/* Right Panel */}
      <div className="w-[50%] rounded-r-3xl bg-gradient-to-br from-[#6520FF] to-[#A020F0] px-10 py-20 text-white">

        <h1 className="text-4xl font-bold text-center">Your Gateway to Success</h1>
        <p className="text-center mt-3 text-white/80">
          Connect with top internships, exciting hackathons, and prepare for PG exams
        </p>

        {/* Feature Cards */}
        <div className="mt-10 flex flex-col gap-7">
          
          <div className="bg-white/10 rounded-2xl p-5 hover:bg-white/20 transition">
            🎯 <span className="font-bold text-lg">Discover Opportunities</span>
            <p className="text-white/70 text-sm mt-1">Find internships and hackathons tailored for you</p>
          </div>

          <div className="bg-white/10 rounded-2xl p-5 hover:bg-white/20 transition">
            🚀 <span className="font-bold text-lg">Build Your Profile</span>
            <p className="text-white/70 text-sm mt-1">Showcase your skills and achievements</p>
          </div>

          <div className="bg-white/10 rounded-2xl p-5 hover:bg-white/20 transition">
            💡 <span className="font-bold text-lg">Prepare for Success</span>
            <p className="text-white/70 text-sm mt-1">Access PG exam resources and guidance</p>
          </div>

        </div>
      </div>

    </div>
  </div>
 </div>
    </>);
}

export default SigninPage