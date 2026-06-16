import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { changeLogin } from "../store/slice/authSlice";

function EditProfile() {
  const username = useSelector((state) => state.auth.username);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    city: "",
    description: "",
    email: "",
    github: "",
    leetCode: "",
    mobileNumber: "",
    skills: "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      
        const res = await fetch("http://localhost:3000/profile/show", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ username }),
        });

        const data = await res.json();
        console.log(data);

        setForm({
          fullName: data?.fullName || "",
          city: data?.city || "",
          description: data?.description || "",
          email: data?.email || "",
          github: data?.github || "",
          leetCode: data?.leetCode || "",
          mobileNumber: data?.mobileNumber || "",
          skills: data?.skills || "",
        });
    
    };

    if (username) fetchProfile();
  }, [username]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(form);
        const res = await fetch("http://localhost:3000/profile/update", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ ...form , username}),
        });
        const data = await res.json();
        console.log(data);
        navigate("/profile");   
  };
  const handleLogout = () => {
    dispatch(changeLogin({ login: false, username: null }));
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleBack = () => {
    navigate("/profile");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-950 to-indigo-950 text-white p-8">
      <div className="flex justify-between items-center mb-10">
        <button
          onClick={handleBack}
          className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
        >
          ← Back to Profile
        </button>

        <button
          onClick={handleLogout}
          className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 transition"
        >
          Logout
        </button>
      </div>

      <div className="max-w-5xl mx-auto mt-8">
        <form
          onSubmit={handleSubmit}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-xl"
        >
          <h2 className="text-2xl font-bold mb-6">✏️ Edit Profile</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Full Name" name="fullName" value={form.fullName} onChange={handleChange} />
            <Input label="City" name="city" value={form.city} onChange={handleChange} />
            <Input label="Email" name="email" value={form.email} onChange={handleChange} />
            <Input label="Mobile Number" name="mobileNumber" value={form.mobileNumber} onChange={handleChange} />
            <Input label="GitHub" name="github" value={form.github} onChange={handleChange} />
            <Input label="LeetCode" name="leetCode" value={form.leetCode} onChange={handleChange} />
            <Input
              label="Skills (comma separated)"
              name="skills"
              value={form.skills}
              onChange={handleChange}
            />
          </div>

          <Textarea
            label="Profile Description"
            name="description"
            value={form.description}
            onChange={handleChange}
          />

          <div className="flex justify-end gap-4 mt-8">
            <button
              type="button"
              onClick={handleBack}
              className="px-6 py-2 rounded-lg bg-white/20 hover:bg-white/30 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 font-semibold transition"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProfile;


function Input({ label, ...props }) {
  return (
    <div>
      <label className="block mb-1 text-sm text-white/80">{label}</label>
      <input
        {...props}
        className="w-full px-4 py-2 rounded-lg bg-white/20 text-white outline-none focus:ring-2 focus:ring-pink-500"
      />
    </div>
  );
}

function Textarea({ label, ...props }) {
  return (
    <div className="mt-6">
      <label className="block mb-1 text-sm text-white/80">{label}</label>
      <textarea
        {...props}
        rows={4}
        className="w-full px-4 py-3 rounded-lg bg-white/20 text-white outline-none focus:ring-2 focus:ring-pink-500 resize-none"
      />
    </div>
  );
}
