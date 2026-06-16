import { useNavigate } from "react-router-dom";
import { changeLogin } from "../store/slice/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
export default function Profile() {
  //declaration
        const isLogin = useSelector(red=>red.auth.isLogin);
        const [email,setEmail] = useState("@abc.com");
        const [location,setLocation] = useState("Mars");
        const [skills,setSkills] = useState(["react","Nodejs","Expressjs"]);
        const [fullname,setFullname] = useState("Hemanshu Ganekar")
        const [github,setGithub] = useState("github/Indigo-mars");
        const [description,setDescription] = useState("XYZ");
        const [education,setEducation] = useState([{exit:"2020-05-31T00:00:00.000Z",instituteName:"Pune Institute of Computer Technology",joining:"2016-07-01T00:00:00.000Z"},
            {exit:"2020-05-31T00:00:00.000Z",instituteName:"Pune Institute of Computer Technology",joining:"2016-07-01T00:00:00.000Z"}
        ]);
        const [expirence,setExpirence] = useState([{exit: "2024-12-31T00:00:00.000Z",instituteName: "CodeSphere Technologies",joining:"2021-01-15T00:00:00.000Z"}]);
        const [percent,setPercent] = useState(40);
  const username = useSelector(red=>red.auth.username);
  const dispatch = useDispatch(); 
  const redirect = useNavigate();
  const handleLogout = async ()=>{
    dispatch(changeLogin({login:false,username:null}))
    localStorage.clear("token");
    await redirect("/login");
   }
   const handleBack=()=>{
    redirect("/home");
   }
   const safe = (fn) => {
    if (typeof fn === "function") fn();
    else console.warn("Profile handler missing");
   };

  const info = async (username)=>{
   const res = await fetch("http://localhost:3000/profile/show",{
       headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem('token')}`
        },
        method: "post",
        body: JSON.stringify({username})
   })
   const response = await res.json();
   console.log(response); 
   setEmail(response.email);
   setLocation(response.city);
   setSkills(response.skills.split(","));
   setFullname(response.fullName);
   setGithub(response.github);
   setDescription(response.description);
   setEducation(response.education);
   return response;
}
  
  const completePercent = ()=>{
    let count = 0;
    if(email!="@abc.com") count++;
    if(location!="Mars") count++; 
    if(github!="github/Indigo-mars") count++; 
    if(description!="XYZ") count++; 
    if(education[0]!=null) count++; 
    return count/5*100;
}

  useEffect(()=>{
    if(!isLogin){
     return redirect("/login");
    }
    info(username);
  },[])
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-950 to-indigo-950 text-white p-8">

      {/* TOP ACTION BAR */}
      <div className="flex justify-between items-center mb-10">
        <button
          onClick={handleBack}
          className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
        >
          ← Back to Home
        </button>

        <button
          onClick={() => handleLogout()}
          className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 transition"
        >
          Logout
        </button>
      </div>

      {/* PROFILE HEADER */}
      <div className="max-w-5xl mx-auto mb-12 flex flex-col md:flex-row gap-8 items-center bg-white/10 p-8 rounded-3xl backdrop-blur">

        <div className="w-28 h-28 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-4xl font-bold">
          👤
        </div>

        <div className="flex-1">
          <h1 className="text-3xl font-bold">{fullname}</h1>
          <p className="text-white/70 mt-1">
            {description}
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            {skills && skills.map((skill)=>{
              return <Tag key={skill} text={skill} />
            })}
          </div>
        </div>

        <button className="px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600"
        onClick={()=>{redirect("/editprofile")}}
        >
          ✏️ Edit Profile
        </button>
      </div>

      {/* PROFILE COMPLETENESS (OUT-OF-THE-BOX) */}
      <div className="max-w-5xl mx-auto mb-14 bg-white/10 p-6 rounded-2xl backdrop-blur">
        <h2 className="text-xl font-semibold mb-3">📊 Profile Completeness</h2>

        <div className="w-full bg-white/10 rounded-full h-3 mb-2">
          <div className={`bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full `}
          style={{ width: `${completePercent()}%` }}
          ></div>
        </div>

        <p className="text-white/70 text-sm">
          Your profile is <b>{completePercent()}%</b> complete. Add resume and achievements to
          improve visibility.
        </p>
      </div>

      {/* DETAILS GRID */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">

        <InfoCard
          title="🎓 Education"
          content={education.map((edu)=>{
            return<div key={edu}>📙 {String(edu.instituteName)}( From : {getFormatedDate(edu.joining)} To : {getFormatedDate(edu.exit)} )" </div>
          })}
        />

        <InfoCard
          title="📍 Location"
          content={location}
        />

        <InfoCard
          title="💻 GitHub"
          content={github}
          clickable
        />

        <InfoCard
          title="📧 EMAIL"
          content={email}
          clickable
        />

      </div>

      {/* RESUME & ACHIEVEMENTS */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

        <div className="bg-white/10 p-6 rounded-2xl backdrop-blur">
          <h3 className="text-xl font-semibold mb-4">📄 Resume</h3>

          <p className="text-white/70 mb-4">
            Upload your resume to increase chances of shortlisting.
          </p>

          <button className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 transition">
            View Resume
          </button>
        </div>

        <div className="bg-white/10 p-6 rounded-2xl backdrop-blur">
          <h3 className="text-xl font-semibold mb-4">🏆 Expirence</h3>

          <ul className="list-disc list-inside text-white/80 space-y-2">
            {
                expirence.map((edu)=>{
            return <li key={edu}>📙 {String(edu.instituteName)}( From : {getFormatedDate(edu.joining)} To : {getFormatedDate(edu.exit)} )" </li>;
            })}
          </ul>
        </div>

      </div>


    </div>
  );
}

/* ---------- SMALL REUSABLE COMPONENTS ---------- */

function Tag({ text }) {
  return (
    <span className="px-3 py-1 rounded-full bg-purple-600/30 text-sm">
      {text}
    </span>
  );
}

function InfoCard({ title, content, clickable }) {
  return (
    <div className="bg-white/10 p-6 rounded-2xl backdrop-blur hover:scale-[1.02] transition">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p
        className={`text-white/80 ${
          clickable ? "underline cursor-pointer" : ""
        }`}
      >
        {content}
      </p>
    </div>
  );
}

const getFormatedDate = (oldDate)=>{
     const date = new Date(oldDate);
     return String(date.getDate()).padStart(2,"0")+"/"+String(date.getMonth()).padStart(2,"0")+"/"+String(date.getYear()).slice(-2)
}

