import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";
export default function Welcome(props) {
  const {
    onHome,
    onInternships,
    onHackathons,
    onPGExams,
    onAbout,
    onProfile,
    onLogout,
  } = props;
  const redirect = useNavigate();
  const safe = (fn) => {
    if (typeof fn === "function") fn();
    else console.warn("Navigation handler missing");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-purple-700 text-white">

      <Navbar/>
      {/* HERO SECTION */}
      <div className="text-center px-8 py-16">
        <h2 className="text-4xl md:text-5xl font-semibold mb-4">
          👋 Welcome to HustleCult
        </h2>
        <p className="text-white/70 text-lg max-w-3xl mx-auto">
          Connecting students with internships, hackathons, and postgraduate
          exam opportunities — all in one place.
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-8 pb-16 max-w-6xl mx-auto">
        <Card
          emoji="💼"
          title="Internships"
          desc="Apply to top roles and gain real-world experience"
          onClick={() => {redirect("/internship")}}
        />
        <Card
          emoji="🏆"
          title="Hackathons"
          desc="Compete, build projects, and win exciting prizes"
          onClick={() => {redirect("/hackathon")}}
        />
        <Card
          emoji="🎓"
          title="PG Exams"
          desc="Prepare for GATE, CAT, GRE and more"
          onClick={() => {redirect("/pg-exam")}}
        />
      </div>
    </div>
  );
}

function Card({ emoji, title, desc, onClick }) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-white/10 p-6 rounded-2xl backdrop-blur
                 hover:scale-105 active:scale-95 transition"
    >
      <div className="text-4xl mb-3">{emoji}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-white/70 text-sm">{desc}</p>
    </div>
  );
}