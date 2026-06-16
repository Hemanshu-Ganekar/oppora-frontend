import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name:"auth",
    initialState:{
        isLogin:false,
        // token:null,
        username:null,
        profile:{
            fullname:null,
            location:null,
            skills:null,
            github:null,
            email:null,
        }
        
    },
    reducers:{
        changeLogin: (state,action)=>{
            state.isLogin=action.payload.login;
            state.username=action.payload.username;
        } 
    }
})

export const {changeLogin} = authSlice.actions;
export default authSlice.reducer;
