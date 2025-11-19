import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Document, Page, pdfjs } from "react-pdf";
import Navbar from "../utils/Navbar";
import { getCourseById } from "../api/api";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "./Course.css";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs"; // Ensure the worker is served from public folder

const Course = () => {
  const { course_id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const navigate = useNavigate();

  // Memoize the options object
  const options = useMemo(
    () => ({
      cMapUrl: `https://unpkg.com/pdfjs-dist@${pdfjs.version}/cmaps/`,
      cMapPacked: true,
    }),
    []
  );

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const fetchedCourse = await getCourseById(+course_id);
        setCourse(fetchedCourse);
        console.log(fetchedCourse);
      } catch (error) {
        console.error("Error fetching course:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [course_id]);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setPageNumber(1); // Reset to the first page
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!course || !course.pdf_path) {
    return (
      <div className="course-container">
        <Navbar />
        <div className="content">
          <div className="notification-box">
            <h2>Course Not Found</h2>
            <p>
              We're sorry, but the course you are looking for does not exist.
            </p>
            <button className="back-button" onClick={() => navigate(-1)}>
              Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="course-container">
      <Navbar />
      <div className="content">
        <h1 style={{color:"white"}}>{course.course_name}</h1>
        <div
          className="pdf-container"
          style={{ overflow: "scroll", height: "600px" }}
        >
          <Document
            file={`/${course.pdf_path}`}
            onLoadSuccess={onDocumentLoadSuccess}
            options={options} // Pass memoized options
          >
            {Array.from(new Array(numPages), (el, index) => (
              <Page key={`page_${index + 1}`} pageNumber={index + 1} />
            ))}
          </Document>
        </div>
        <div className="button-container">
          <a
            href={`/${course.pdf_path}`}
            download
            className="btn btn-primary telecharger-btn"
          >
            Télécharger PDF
          </a>
          <button
            className="btn btn-primary demarrer-btn"
            onClick={() => navigate(`/quiz/${course_id}`)}
          >
            Démarrer le test
          </button>
        </div>
      </div>
    </div>
  );
};

export default Course;
