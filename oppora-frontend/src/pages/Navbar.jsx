import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png"
const Navbar = ()=>{
 const redirect = useNavigate();    
    return(
<>
  <nav className="backdrop-blur-xl bg-gradient-to-r from-black/40 via-purple-900/40 to-purple-700/40 text-white px-10 py-4 flex items-center justify-between border-b border-gray-400/20 sticky top-0 left-0 w-full z-50 ">

  
    <div className="flex items-center gap-3 cursor-pointer">
      <img src={logo} alt="logo" className="h-10" />
      <h1 className="font-semibold tracking-wide text-lg">HustleCult</h1>
    </div>


    <div className="flex gap-8 text-sm font-medium">
      <h1 className="relative cursor-pointer hover:text-purple-300 after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:bg-white after:w-full after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
        onClick={() => redirect("/home")}>
        HOME
      </h1>
      <h1 className="hover:text-purple-300 cursor-pointer" onClick={() => redirect("/internship")}>INTERNSHIPS</h1>
      <h1 className="hover:text-purple-300 cursor-pointer" onClick={() => redirect("/hackathon")}>HACKATHONS</h1>
      <h1 className="hover:text-purple-300 cursor-pointer" onClick={() => redirect("/pg-exam")}>PG-EXAMS</h1>
      <h1 className="hover:text-purple-300 cursor-pointer" onClick={() => redirect("/about")}>ABOUT</h1>
      <h1 className="hover:text-purple-300 cursor-pointer" onClick={() => redirect("/profile")}>PROFILE</h1>
    </div>

  </nav>
</>

    );
}

export default Navbar