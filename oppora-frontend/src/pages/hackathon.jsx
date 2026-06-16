import { useRef, useState, useEffect } from "react";
import { useSelector } from "react-redux";
import Navbar from "./Navbar.jsx";
import { useNavigate } from "react-router-dom";

const Hackathon = (props) => {
  const username = useSelector((state) => state.auth.username);
  const { onHome, onLogout } = props;
  const isLogin = useSelector(red=>red.auth.isLogin);
  const redirect = useNavigate();
  const [hackathons, setHackathons] = useState([
    {
      _id: "6917378c9c5a58c05522da7c",
      title: "AI Innovators Hackathon",
      description: "Build AI solutions",
      mode: "online",
      location: "Mumbai",
      startDate: "2025-01-20T00:00:00.000Z",
      endDate: "2025-01-22T00:00:00.000Z",
      prizes: ["₹20,000", "₹10,000"],
      tags: ["AI", "Hackathon"],
      score: 12.25
    },
  ]);

  const skillsField = useRef();
  const locationField = useRef();

  const handleSearch = async () => {
    const data = await findHackathon(
      username,
      skillsField.current.value,
      locationField.current.value
    );
    setHackathons(data);
  };

  useEffect(() => {
    const fetchRecommendations = async () => {
      if(!isLogin){
        return redirect("/login");
      }
      if (!username) return;
      try {
        const data = await recommendHackathon(username);
        setHackathons(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRecommendations();
  }, [username]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-purple-700 text-white">
      <Navbar />

      {/* HEADER */}
      <div className="px-8 py-10 max-w-6xl mx-auto">
        <h2 className="text-4xl font-semibold mb-2">💻 Explore Hackathons</h2>
        <p className="text-white/70">
          Find hackathons that match your skills and interests
        </p>
      </div>

      {/* SEARCH */}
      <div className="px-8 max-w-6xl mx-auto mb-6">
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="text"
            placeholder="Search skills (e.g. AI, React)"
            ref={skillsField}
            className="flex-1 px-4 py-3 rounded-lg bg-white/10 text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="text"
            placeholder="Location (e.g. Mumbai, Remote)"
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

      {/* HACKATHON CARDS */}
      <div className="px-8 pb-16 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {hackathons.map((item) => (
          <HackathonCard key={item._id} {...item} />
        ))}
      </div>
    </div>
  );
};

export default Hackathon;

/* ---------- HACKATHON CARD ---------- */
function HackathonCard({
  title,
  description,
  mode,
  location,
  startDate,
  endDate,
  prizes,
  tags,
  score,
}) {
  const formattedStart = new Date(startDate).toLocaleDateString();
  const formattedEnd = new Date(endDate).toLocaleDateString();

  return (
    <div className="bg-white/10 rounded-2xl p-6 backdrop-blur transition hover:scale-105">
      {/* HEADER */}
      <div className="mb-2">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-white/70 text-sm">{description}</p>
      </div>

      {/* DETAILS */}
      <div className="space-y-1 text-sm">
        <p>📍 {location}</p>
        <p>💻 Mode: {mode}</p>
        <p>📅 {formattedStart} - {formattedEnd}</p>
        <p>🏆 Prizes: {prizes.join(", ")}</p>
        <p>🏷️ Tags: {tags.join(", ")}</p>
      </div>

      {/* SCORE */}
      <div className="mt-4">
        <p className="text-xs mb-1">Match Score</p>
        <div className="w-full bg-white/10 h-2 rounded-full">
          <div
            className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
            style={{ width: `${score }%` }}
          />
        </div>
        <p className="text-xs mt-1 text-white/70">{(score ).toFixed(1)}% match</p>
      </div>

      <button className="mt-4 w-full px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition">
        Register Now
      </button>
    </div>
  );
}

/* ---------- API ---------- */
const findHackathon = async (username, skills, location) => {
  console.log(username, skills, location);

  const res = await fetch("http://localhost:3000/hackathon/find", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    method: "POST",
    body: JSON.stringify({ username, skills, location }),
  });

  if (!res.ok) {
    throw new Error("Failed to find hackathons");
  }

  const response = await res.json();
  console.log(response);
  return response.recommendations;
};

const recommendHackathon = async (username) => {
  console.log(username);

  const res = await fetch("http://localhost:3000/hackathon/recommend", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    method: "POST",
    body: JSON.stringify({ username }),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch hackathon recommendations");
  }

  const response = await res.json();
  console.log(response);
  return response.recommendations;
};
