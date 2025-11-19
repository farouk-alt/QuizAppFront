import React, { useEffect, useState } from "react";
import "./Navbar.css";
import {
  getCoursesByFieldAndBySemester,
  getSemestres,
  getPicture,
  getStudentIdByLogin,
} from "../api/api";
import { useNavigate, Link } from "react-router-dom";

const Navbar = () => {
  const [semestres, setSemestres] = useState([]); // Stores semesters
  const [coursesBySemester, setCoursesBySemester] = useState({}); // Stores courses by semester ID
  const [hoveredSemester, setHoveredSemester] = useState(null); // Tracks the semester being hovered
  const [pic, setPic] = useState(null);
  const navigate = useNavigate();

  // Fetch semesters on mount

  useEffect(() => {
    const fetchSemestres = async () => {
      try {
        const response = await getSemestres();
        setSemestres(response);
      } catch (error) {
        console.error("Error fetching semestres:", error);
      }
    };

    fetchSemestres();
  }, []);

  useEffect(() => {
    const fetchProfilePicture = async () => {
      try {
        const id = await getStudentIdByLogin(localStorage.getItem("login"));
        const response = await getPicture(+id);
        console.log("API Response:", response);
        
        setPic(response);
      } catch (error) {
        console.error("Error fetching profile picture:", error);
      }
    };

    fetchProfilePicture();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("fieldId");
    localStorage.removeItem("name");
    localStorage.removeItem("profilePicture"); // Remove profile picture when logging out
    navigate("/"); // Redirect to home or login page
  };

  // Fetch courses when hovering over a semester
  const fetchCoursesForSemester = async (semesterId) => {
    try {
      if (coursesBySemester[semesterId]) return;

      const response = await getCoursesByFieldAndBySemester(
        localStorage.getItem("fieldId"),
        semesterId
      );
      // Ensure the response is an array
      if (Array.isArray(response)) {
        setCoursesBySemester((prev) => ({
          ...prev,
          [semesterId]: response,
        }));
      } else {
        console.error("Expected an array but received:", response);
      }
    } catch (error) {
      console.error("Error fetching courses for semester:", error);
    }
  };

  // Get the profile picture URL from localStorage
  const profilePicturePath = localStorage.getItem("profilePicture");

  // Assuming profilePicturePath looks like: "/uploaded-files/{fileName}"
  const profilePicture = pic
    ? `http://localhost:8081${pic.replace(/\\/g, "/")}` // Replace backslashes with forward slashes for the URL
    : "https://placehold.co/400"; // Fallback to a default image if not set

    console.log("Profile Picture:", pic);
  return (
    <div className="navbar">
      <div className="navbar-left">
        <h3>Panel d’étudiants</h3>
      </div>
      <div className="navbar-right">
        {/* Home Link */}
        <Link to="/home" className="navbar-item">
          Home
        </Link>
        {/* Cours Dropdown */}
        <div className="navbar-item dropdown">
          <span>Cours</span>
          <div className="dropdown-content">
            {semestres?.map((semestre) => (
              <div
                key={semestre.semester_id}
                className="dropdown-item"
                onMouseEnter={() => {
                  setHoveredSemester(semestre.semester_id);
                  fetchCoursesForSemester(semestre.semester_id);
                }}
                onMouseLeave={() => setHoveredSemester(null)}
              >
                <span>{semestre.semester_name}</span>
                {hoveredSemester === semestre.semester_id && (
                  <div className="sub-dropdown-content">
                    {Array.isArray(coursesBySemester[semestre.semester_id]) ? (
                      coursesBySemester[semestre.semester_id].map((course) => (
                        <Link
                          key={course.course_id}
                          to={`/course/${course.course_id}`}
                        >
                          {course.course_name}
                        </Link>
                      ))
                    ) : (
                      <span>Loading...</span> // Or handle errors
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <Link
          to={"/dashboard"}
          className="navbar-item"
          style={{ marginRight: "45px" }}
        >
          Dashboard
        </Link>

        {/* Profile Menu */}
        <div className="profile-menu dropdown">
          <div
            className="profile-circle"
            style={{
              backgroundImage: `url(${profilePicture})`, // Directly use the full URL for the profile picture
            }}
          ></div>

          <div className="profile-triangle"></div>
          <div className="profile-dropdown-content">
            <Link to={"/edit-profile"}>Edit Profile</Link>
            <a href="#" onClick={handleLogout}>
              Logout
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
