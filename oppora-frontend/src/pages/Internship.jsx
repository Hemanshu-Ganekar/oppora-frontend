import { useRef, useState } from "react";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import Navbar from "./Navbar.jsx";
import { useNavigate } from "react-router-dom";
let username;

const Internships = (props) => {
    username = useSelector(red => red.auth.username);
    const isLogin = useSelector(red=>red.auth.isLogin);
    const { onHome, onLogout } = props;
    const [showApply,setShowApply] = useState(false);
    const [internships, setInternships] = useState([{
        name: "Google",
        position: "Junior Intern",
        location: "Pune, Baner",
        stipend: 10000,
        experience: 7,
        score: 72,
    }]);
    const redirect  = useNavigate();
   const skillsField = useRef();
   const locationField = useRef(null);

    const handleSearch = async () => {
        const data = await findInternship(username,skillsField.current.value,locationField.current.value);
        setInternships(data);
    } 

    const safe = (fn) => {
        if (typeof fn === "function") fn();
        else console.warn("Navigation handler missing");
    };

    useEffect(() => {
        if(!isLogin){
            return redirect("/login");
        }
        const fetchRecommendations = async () => {
            if (!username) return;

            try {
              const data = await recommendInternship(username);
              console.log(data);
      setInternships(data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchRecommendations();
    }, [username])

    

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-purple-700 text-white">
            <Navbar />
            
            { showApply &&
                    <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
      <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-6 rounded-2xl shadow-2xl w-[90%] max-w-md text-white animate-fadeIn">
        
        <div className="flex justify-center mb-4">
          <div className="bg-white/20 p-4 rounded-full text-3xl">
            🎉
          </div>
        </div>

        <h2 className="text-2xl font-bold text-center mb-2">
          Application Submitted!
        </h2>

        <p className="text-white/90 text-center mb-6">
          You have successfully applied for this internship.  
          The recruiter will review your profile soon.
        </p>

        <div className="flex gap-3">
          <button
            onClick={() => setShowApply(false)}
            className="flex-1 bg-white/20 hover:bg-white/30 transition rounded-lg py-2"
          >
            Close
          </button>

          <button
            onClick={() => redirect("/profile")}
            className="flex-1 bg-white text-purple-700 font-semibold hover:bg-white/90 transition rounded-lg py-2"
          >
            View Profile
          </button>
        </div>
      </div>
                     </div>
            }

            {/* HEADER */}
            <div className="px-8 py-10 max-w-6xl mx-auto">
                <h2 className="text-4xl font-semibold mb-2">💼 Explore Internships</h2>
                <p className="text-white/70">
                    Apply smarter with peer reviews and match scores
                </p>
            </div>
            {/* SKILL SEARCH */}
            <div className="px-8 max-w-6xl mx-auto mb-6">
            <div className="flex flex-col md:flex-row gap-3">
                <input
                type="text"
                placeholder="Search skills (e.g. React, Node, MongoDB)"
                ref={skillsField}
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-purple-500"
                />

                <input
                type="text"
                placeholder="Location (e.g. Pune, Remote)"
                ref={locationField}
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-purple-500"
                />

                <button
                onClick={handleSearch}
                className="px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-700 transition font-medium"
                >
                🔍 Search
                </button>
            </div>
            </div>

            {/* INTERNSHIP CARDS */}
            <div className="px-8 pb-16 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                {internships.map((item, idx) => (
                    <InternshipCard key={idx} {...item} setShowApply={setShowApply} />
                ))}
            </div>
        </div>
    );
}
export default Internships;
/* ---------- CARD ---------- */
function InternshipCard({
    name,
    position,
    location,
    stipend,
    experience,
    score,
    _id,
    setShowApply
}) {
    const handleApply = ()=>{
        applyInternship(username,_id,setShowApply);
    }
    const redirect = useNavigate();
    return (
        <div className="bg-white/10 rounded-2xl p-6 backdrop-blur transition hover:scale-105"
         onClick={()=>{redirect(`/showInternship/${name}`)}}
        >

            {/* HEADER */}
            <div className="mb-2">
                <h3 className="text-xl font-semibold">{position}</h3>
                <p className="text-white/70 text-sm">{name}</p>
            </div>

            {/* DETAILS */}
            <div className="space-y-1 text-sm">
                <p>📍 {location}</p>
                <p>💰 ₹{stipend} / month</p>
                {/* <p>📆 Experience: {experience} months</p> */}
            </div>

            {/* SCORE */}
            <div className="mt-4">
                <p className="text-xs mb-1">Match Score</p>
                <div className="w-full bg-white/10 h-2 rounded-full">
                    <div
                        className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                        style={{ width: `${score*100}%` }}
                    />
                </div>
                <p className="text-xs mt-1 text-white/70">{(score*100).toFixed(2)}% match</p>
            </div>

            {/* ACTION */}
            <button className="mt-4 w-full px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition"
                    onClick={()=>{handleApply()}}
            >
                Apply Now
            </button>
        </div>
    );
}




const recommendInternship = async (username) => {
    console.log(username);
    const res = await fetch("http://localhost:3000/internship/recommend", {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem('token')}`
        },
        method: "post",
        body: JSON.stringify({ username })
    })
    const response = await res.json();
    console.log(response);
    return response.recommendations;
}

const findInternship = async (username,skills,location) => {
    console.log(username,skills);
    const res = await fetch("http://localhost:3000/internship/find", {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem('token')}`
        },
        method: "post",
        body: JSON.stringify({ username , skills , location})
    })
    const response = await res.json();
    console.log(response);
    return response.recommendations;
}

const applyInternship = async (username,internId,setShowApply)=>{
    console.log(internId);
     const res =  await fetch("http://localhost:3000/internship/apply",{
       headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem('token')}`
        },
        method: "post",
        body: JSON.stringify({username,internId})
   })
   const data= await res.json();
   setShowApply(true);
}

