
import {useSelector} from "react-redux";
import { changeLogin } from "../store/slice/authSlice";
export const setlogin = async (username,password)=>{
      const responce = await fetch("http://localhost:3000/login",{
        headers:{
         "Content-Type":"application/json",   
        },
        method:"Post",
        body:JSON.stringify({
            username,password
        })
      })
      const res = await responce.json();
      localStorage.setItem("token",res.token)
      console.log(res); 
       if(res.message=="Login succcess!!"){
        return res.token        
       }else{
        return null;
       }
}

export const signin = async (username,password,email,info)=>{
      const responce = await fetch("http://localhost:3000/signin",{
        headers:{
         "Content-Type":"application/json",   
        },
        method:"Post",
        body:JSON.stringify({
          username,password,email,...info
        })
      })
      console.log(username,password,email)
      const res = await responce.json();
      console.log(res);
     
}