import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './store/store.js'
import {Provider} from "react-redux"
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Login from './pages/Login.jsx'
import SigninPage from './pages/signin.jsx'
import Welcome from './pages/Homepage.jsx'
import Internships from './pages/Internship.jsx'
import Hackathon from './pages/hackathon.jsx'
import Profile from './pages/profile.jsx'
import About from './pages/About.jsx'
import PGExams from './pages/PGExam.jsx'
import EditProfile from './pages/EditProfile.jsx'
import ShowInternship from './pages/showInternship.jsx'
const router = createBrowserRouter([
  {
    path:"/",
    element:<Welcome/>,
    children:[
    ]
  },{
   path:"/login",
        element:<Login/>
  },{
   path:"/signin",
        element:<SigninPage/>
  },{
      path:"/home",
      element:<Welcome/>
  },{
      path:"/internship",
      element:<Internships/>
  },{
    path:"/hackathon",
    element:<Hackathon/>
  },{
    path:"/profile",
    element:<Profile/>
  },{
    path:"/about",
    element:<About/>
  },{
    path:"/pg-exam",
    element:<PGExams/>
  },{
    path:"/editProfile",
    element:<EditProfile/>
  },{
    path:"/showInternship/:name",
    element:<ShowInternship/>
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
     <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
