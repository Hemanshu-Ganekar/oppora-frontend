import { useRef, useState } from "react";
import { setlogin } from "../function/authFunction.js";
import { useDispatch } from "react-redux";
import { changeLogin } from "../store/slice/authSlice.js";
import logo from "../assets/logo.png"
import { redirect } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const Login = ()=>{
    const redirect = useNavigate();
    const [showPopup,setShowPopup] = useState(false);
    const dispatch = useDispatch();
    const usernameField = useRef();
    const passwordField = useRef();
    const loginButton = async ()=>{
      const token = await setlogin(usernameField.current.value,passwordField.current.value);
      if(token){
      dispatch(changeLogin({login:true,username:usernameField.current.value}));
      redirect("/home");
      }else{
        setShowPopup(true)
      }
    }
    return(<div className="bg-gradient-to-br from-black via-[#1A0B33] to-[#6B21FF] ">
   
   {showPopup && (
  <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
    <div className="bg-white p-6 rounded-2xl shadow-lg text-center animate-bounce">
      <h2 className="text-red-500 font-bold text-xl">Login Failed!</h2>
      <p className="text-gray-700 mt-2">Invalid username or password</p>
      <button 
        onClick={() => setShowPopup(false)}
        className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
      >
        Okay
      </button>
    </div>
  </div>
)}

   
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
        <h1 className="text-4xl font-bold text-white mt-4">Welcome Back</h1>
        <p className="text-white/70 text-sm">Login as Candidate</p>

        {/* Username */}
        <div className="bg-white/10 border border-white/20 rounded-xl flex items-center px-4">
          <span className="text-white/50 text-xl">👤</span>
          <input ref={usernameField} type="text" placeholder="Enter your username"
            className="bg-transparent w-full px-3 py-4 text-white outline-none" />
        </div>


        {/* Password */}
        <div className="bg-white/10 border border-white/20 rounded-xl flex items-center px-4">
          <span className="text-white/50 text-xl">🔒</span>
          <input ref={passwordField} type="password" placeholder="Enter your password"
            className="bg-transparent w-full px-3 py-4 text-white outline-none" />
        </div>

        <div className="flex justify-between mx-1">
          <span className="text-white/60 cursor-pointer text-sm">Forgot Password?</span>
        </div>

        {/* Login Button */}
        <button onClick={() => loginButton()}
          className="mt-3 w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90">
          Login →
        </button>

        {/* Sign Up */}
        <p className="text-center text-white/70 mt-2 text-sm">
          Don't have an account? <span className="text-white underline cursor-pointer" onClick={()=>{redirect("/signin")}}>Sign Up</span>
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
    );
}

export default Login