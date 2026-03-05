import { Route, Router, Routes } from "react-router"
import Register from "./User/Register"
import LoginPage from "./User/Login"
import Home from "./Home"
import Profile from "./User/Getprofile"
import MovieUpload from "./User/Movieupload"

function App() {
  return (
   <Routes>
    <Route path="/" element={<Home />} />
<Route path="/register" element={<Register />} />
<Route path="/login" element={<LoginPage />} />
<Route path="/profile" element={<Profile/>}/>
<Route path="/upload" element={<MovieUpload/>}/>

   </Routes>
      
  )
}

export default App