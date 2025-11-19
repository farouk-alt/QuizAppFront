import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Login from "./login/Login";
import Home from "./components/Home";
import Course from "./components/Course";
import Quiz from "./components/Quiz";
import SuccessPage from "./components/SuccessPage";
import FailPage from "./components/FailPage";
import Dashboard from "./components/Dahsboard";
import EditProfile from "./components/EditProfile";


function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path ="/course/:course_id" element={<Course />} />
        <Route path="/quiz/:course_id" element={<Quiz />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="fail" element={<FailPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/edit-profile" element={<EditProfile />} />
      </Routes> 
    </Router>
  )
}

export default App
