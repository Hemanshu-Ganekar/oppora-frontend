import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

const ShowInternship = () => {
    const { name } = useParams();
    const username = useSelector(red=>red.auth.username)
    const redirect = useNavigate();
    const [showApply,setShowApply] = useState(false);
    const [internshipData, setInternshipData] = useState({});
    useEffect(() => {
        if (!name) return;
        const show = async () => {
            console.log(name);
            const res = await fetch("http://localhost:3000/internship/show", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify({ name }),
            });
            const data = await res.json();
            console.log(data);
            setInternshipData({ ...data });
        }
        show();
    }, []);

    const handleBack = () => {
        redirect(-1);
    }

    const handleApply = async ()=>{
        applyInternship(username,internshipData._id,setShowApply);
    }

    return (
        <div>
            <div className="min-h-screen bg-gradient-to-br from-black via-purple-950 to-indigo-950 text-white p-8">

                <div className="flex items-center mb-8">
                    <button
                        className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
                        onClick={handleBack}
                    >
                        ← Back
                    </button>
                </div>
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
                <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-xl">

                    <div className="border-b border-white/10 pb-5 mb-6">
                        <h1 className="text-3xl font-bold capitalize">
                            {internshipData?.position || "Internship Position"}
                        </h1>
                        <p className="text-white/70 mt-1 text-lg">
                            {internshipData?.name || "Company Name"}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

                        <InfoItem label="🏢 Company" value={internshipData?.name} />
                        <InfoItem label="📍 Location" value={internshipData?.location} />
                        <InfoItem label="🧑‍💻 Experience Required" value={`${internshipData?.expirence || 0} yrs`} />
                        <InfoItem label="💰 Stipend" value={`₹ ${internshipData?.stipend || 0} / month`} />
                        <InfoItem label="📧 Contact Email" value={internshipData?.mail} />
                        <InfoItem label="📞 Contact Number" value={internshipData?.number} />

                    </div>

                    <div className="mb-8">
                        <h2 className="text-xl font-semibold mb-3">👥 Applicants</h2>
                        <div className="bg-white/10 rounded-lg p-4">
                            <p className="text-lg font-medium">
                                {internshipData?.applicants?.length || 0} Applicants Applied
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            className="px-6 py-3 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 font-semibold transition"
                        onClick={handleApply}
                        >
                            Apply Now
                        </button>
                    </div>

                </div>
            </div>


        </div>
    );
}
export default ShowInternship;

const InfoItem = ({ label, value }) => (
    <div className="bg-white/10 rounded-lg p-4">
        <p className="text-sm text-white/60 mb-1">{label}</p>
        <p className="font-medium break-all">
            {value || "—"}
        </p>
    </div>
);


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
