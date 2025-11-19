// import { getSemestres } from "../api/api";
// import Navbar from "../utils/Navbar"; // Assuming Navbar is in the same directory
// import "./Home.css"; // Create a styles.css for custom styles if needed
// import { useState , useEffect } from "react";

// const StudentPanel = () => {
//   const username = "fkarti"; // Replace with dynamic username from state or props
//   const courses = [
//     { title: "Java Avancé", image: "java.png" },
//     { title: "Big Data", image: "bigdata.png" },
//     { title: "AGL", image: "agl.png" },
//     { title: "Gestion de Projet", image: "gestion.png" },
//     { title: "Architecture Client/Serveur", image: "architecture.png" },
//     { title: "Web Avancé", image: "web.png" },
//     { title: "UML", image: "uml.png" },
//     { title: "Intelligence Artificielle", image: "ai.png" },
//   ];

//   const [semestres, setSemestres] = useState([]); // Stores semesters
//     useEffect(() => {
//       const fetchSemestres = async () => {
//         try {
//           const response = await getSemestres();
//           setSemestres(response);
//         } catch (error) {
//           console.error("Error fetching semestres:", error);
//         }
//       };

//       fetchSemestres();
//     }, []);

//   return (
//     <div className="student-panel">
//       <Navbar />
//       <div className="content">
//         <img src="logo.png" alt="IGA Logo" className="logo" />
//         <h1>Bonjour {username}!</h1>
//         <button className="consult-button">Consulter vos cours</button>
//       </div>
//       <div className="line"></div>

//       {/* Search and Filter Section */}
//       <div className="filter-section">
//         <input
//           type="text"
//           className="form-control"
//           placeholder="Rechercher par nom"
//         />
//         <select className="form-select">
//           <option value="">Choisir une option</option>
//           {semestres.map((semestre) => (
//             <option key={semestre.semester_id} value={semestre.semester_id}>
//               {semestre.semester_name}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Cards Section */}
//       <div className="card-grid">
//         {courses.map((course, index) => (
//           <div className="card" key={index}>
//             <img src={course.image} className="card-img-top" alt={course.title} />
//             <div className="card-body">
//               <h5 className="card-title">{course.title}</h5>
//               <p className="card-text">
//                 Some brief information about the course.
//               </p>
//               <button className="btn btn-primary">Consulter</button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default StudentPanel;
import React, { useState, useEffect } from "react";
import Navbar from "../utils/Navbar"; // Assuming Navbar is in the same directory
import {
  getCoursesByField,
  getCoursesByFieldAndBySemester,
  getSemestres,
} from "../api/api"; // Import API functions
import "./Home.css";
import { Link, useNavigate } from "react-router-dom";

const StudentPanel = () => {
  const fieldId = +localStorage.getItem("fieldId");
  const [courses, setCourses] = useState([]);
  const [semestres, setSemestres] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const semestresResponse = await getSemestres();
        setSemestres(semestresResponse || []);

        const coursesResponse = await getCoursesByField(fieldId);
        if (Array.isArray(coursesResponse)) {
          setCourses(coursesResponse);
        } else {
          console.error("Courses response is not an array:", coursesResponse);
        }
      } catch (error) {
        console.error("Error fetching initial data:", error);
      }
    };
    fetchInitialData();
  }, [fieldId]);

  useEffect(() => {
    const fetchFilteredCourses = async () => {
      try {
        const response =
          selectedSemester === ""
            ? await getCoursesByField(fieldId)
            : await getCoursesByFieldAndBySemester(fieldId, selectedSemester);
        if (Array.isArray(response)) {
          setCourses(response);
        } else {
          console.error("Filtered courses response is not an array:", response);
          setCourses([]); // Set courses to an empty array on failure
        }
      } catch (error) {
        console.error("Error fetching filtered courses:", error);
        setCourses([]); // Set courses to an empty array on error
      }
    };
    fetchFilteredCourses();
  }, [selectedSemester, fieldId]);
  const filteredCourses = courses?.filter((course) =>
    course.course_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="student-panel">
      <Navbar />
      <div className="content">
        <img src="logo.png" alt="IGA Logo" className="logo" />
        <h1 style={{ color: "white" }}>
          Bonjour {localStorage.getItem("name")}!
        </h1>
        <a href="#line">
          <button className="consult-button">Consulter vos cours</button>
        </a>
      </div>
      <div className="line" id="line"></div>

      {/* Search and Filter Section */}
      <div className="filter-section">
        <input
          type="text"
          className="form-control"
          placeholder="Rechercher par nom"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="form-select"
          value={selectedSemester}
          onChange={(e) => setSelectedSemester(e.target.value)}
        >
          <option value="">Tous les semestres</option>
          {semestres?.map((semestre) => (
            <option key={semestre.semester_id} value={semestre.semester_id}>
              {semestre.semester_name}
            </option>
          ))}
        </select>
      </div>

      {/* Cards Section */}
      <div className="card-grid">
        {filteredCourses.map((course, index) => (
          <div className="card" key={index}>
            {course.image_path ? (
              <img
                src={course.image_path}
                className="card-img-top"
                alt={course.course_name}
              />
            ) : (
              <img
                src="no_pic.png"
                className="card-img-top"
                alt={course.course_name}
              />
            )}
            <div className="card-body">
              <h5 className="card-title">{course.course_name}</h5>
                <Link
                  style={{ color: "white" }}
                    to={`/course/${course.course_id}`}
                >
              <button className="btn btn-primary">
                  Consulter
              </button>
                </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentPanel;
