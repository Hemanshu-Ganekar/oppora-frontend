import { useEffect } from "react";
import Navbar from "./Navbar";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
export default function PGExams(props) {
  const { onHome, onInternships, onHackathons, onLogout } = props;
  const isLogin = useSelector(red=>red.auth.isLogin);
  const redirect = useNavigate();
  const safe = (fn) => {
    if (typeof fn === "function") fn();
    else console.warn("Navigation handler missing");
  };
   useEffect(()=>{
     if(!isLogin) return redirect("/login");
   },[]);
  // Future-ready data (API later)
  const exams = [
    {
      name: "GATE",
      desc: "Engineering & Technology postgraduate entrance exam",
      difficulty: "Hard",
      prep: "8–12 Months",
      success: "15%",
      outcomes: "M.Tech, PSUs, Research",
      who: "Engineering students",
    },
    {
      name: "CAT",
      desc: "MBA entrance exam for IIMs & top B-schools",
      difficulty: "Hard",
      prep: "10–12 Months",
      success: "2%",
      outcomes: "MBA, Management Roles",
      who: "Final year / Graduates",
    },
    {
      name: "GRE",
      desc: "International PG entrance exam",
      difficulty: "Medium",
      prep: "4–6 Months",
      success: "30%",
      outcomes: "MS, MBA Abroad",
      who: "Students planning abroad studies",
    },
    {
      name: "UPSC CSE",
      desc: "Civil Services Examination",
      difficulty: "Very Hard",
      prep: "12–24 Months",
      success: "0.2%",
      outcomes: "IAS, IPS, IFS",
      who: "Dedicated aspirants",
    },
    {
      name: "NET",
      desc: "Eligibility for Lectureship & Research",
      difficulty: "Medium",
      prep: "6–8 Months",
      success: "6%",
      outcomes: "JRF, Assistant Professor",
      who: "Postgraduates",
    },
    {
      name: "CLAT PG",
      desc: "Postgraduate law entrance exam",
      difficulty: "Medium",
      prep: "5–7 Months",
      success: "10%",
      outcomes: "LLM, Legal Academia",
      who: "Law graduates",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-purple-700 text-white">

     

        <Navbar/>

    

      
      <div className="px-8 py-10 max-w-6xl mx-auto">
        <h2 className="text-4xl font-semibold mb-2">
          🎓 Postgraduate Entrance Exams
        </h2>
        <p className="text-white/70">
          Choose the right exam based on your goals, difficulty, and preparation time
        </p>
      </div>

     
      {exams.length === 0 && (
        <p className="text-center text-white/60 mt-20">
          📚 Exam data will be available soon.
        </p>
      )}

     
      <div className="px-8 pb-16 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {exams.map((exam, idx) => (
          <ExamCard key={idx} {...exam} />
        ))}
      </div>

      
      <p className="text-center text-white/50 text-sm pb-8">
        Exam insights are indicative and meant to help students plan strategically.
      </p>
    </div>
  );
}

function ExamCard({
  name,
  desc,
  difficulty,
  prep,
  success,
  outcomes,
  who,
}) {
  return (
    <div className="bg-white/10 rounded-2xl p-6 backdrop-blur
                    hover:scale-105 active:scale-95 transition">

      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-semibold">{name}</h3>
        <span className="text-xs bg-purple-600/30 px-2 py-1 rounded">
          {difficulty}
        </span>
      </div>

      <p className="text-white/70 text-sm mb-3">{desc}</p>

      <p className="text-sm">⏳ Prep Time: {prep}</p>
      <p className="text-sm">📈 Success Rate: {success}</p>
      <p className="text-sm">🎯 Who Should Apply: {who}</p>
      <p className="text-sm mb-3">🧭 Career Outcomes: {outcomes}</p>

      {/* ROADMAP CTA (OUT-OF-THE-BOX) */}
      <button className="w-full px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition">
        View Preparation Roadmap
      </button>
    </div>
  );
}