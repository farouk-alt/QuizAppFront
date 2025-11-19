import React, { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Navbar from "../utils/Navbar";
import {
  getStudentIdByLogin,
  getStudentTestStats,
  getPerformanceByCourse,
  getQuestionPerformanceStats,
  getGlobalStats,
} from "../api/api";
import "./Dashboard.css";

const COLORS = [
  "#8884d8",
  "#82ca9d",
  "#ffc658",
  "#ff8042",
  "#8dd1e1",
  "#a4de6c",
  "#d0ed57",
];

const Dashboard = () => {
  const [testStats, setTestStats] = useState({});
  const [performanceStats, setPerformanceStats] = useState([]);
  const [questionStats, setQuestionStats] = useState({});
  const [globalStats, setGlobalStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [studentId, setStudentId] = useState(null);

  useEffect(() => {
    const fetchStudentId = async () => {
      const id = await getStudentIdByLogin(localStorage.getItem("login"));
      setStudentId(+id);
    };

    fetchStudentId();
  }, []);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const studentTestStats = await getStudentTestStats(studentId);
        const studentPerformanceStats = await getPerformanceByCourse(studentId);
        const studentQuestionStats = await getQuestionPerformanceStats(
          studentId
        );
        const fetchedGlobalStats = await getGlobalStats();
        setTestStats(studentTestStats);
        setPerformanceStats(studentPerformanceStats);
        setQuestionStats(studentQuestionStats);
        setGlobalStats(fetchedGlobalStats);
      } catch (error) {
        setError("Failed to load student stats.");
      } finally {
        setLoading(false);
      }
    };

    if (studentId) {
      fetchStats();
    }
  }, [studentId]);

  return (
    <div className="dashboard-container">
      <Navbar />
      <div className="dashboard-content">
        {loading ? (
          <p className="dashboard-loading">Loading stats...</p>
        ) : error ? (
          <p className="dashboard-error">{error}</p>
        ) : (
          <div className="dashboard-grid">
            {/* Test Statistics */}
            <div className="dashboard-card">
              <h2>Test Statistics</h2>
              <div className="dashboard-chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        {
                          name: "Completed Tests",
                          value: testStats.completed_tests || 0,
                        },
                        {
                          name: "Remaining Tests",
                          value:
                            (globalStats.total_tests || 0) -
                            (testStats.completed_tests || 0),
                        },
                      ]}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100} // Larger radius for the pie
                      label
                    >
                      {COLORS.map((color, index) => (
                        <Cell key={`cell-${index}`} fill={color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Performance by Course */}
            <div className="dashboard-card">
              <h2>Performance by Course</h2>
              <div className="dashboard-chart-container">
                {performanceStats.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={performanceStats}>
                      <XAxis dataKey="course_name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="average_score" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="dashboard-no-data">
                    No performance data available.
                  </p>
                )}
              </div>
            </div>

            {/* Question Statistics */}
            <div className="dashboard-card">
              <h2>Question Statistics</h2>
              <div className="dashboard-chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        {
                          name: "Correct Answers",
                          value: questionStats.correct_answers || 0,
                        },
                        {
                          name: "Incorrect Answers",
                          value: questionStats.incorrect_answers || 0,
                        },
                      ]}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100} // Larger radius for the pie
                      label
                    >
                      {COLORS.map((color, index) => (
                        <Cell key={`cell-${index}`} fill={color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Global Statistics */}
            <div className="dashboard-card">
              <h2>Global Statistics</h2>
              <div className="dashboard-chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      {
                        name: "Total Tests",
                        value: globalStats.total_tests || 0,
                      },
                      {
                        name: "Average Score",
                        value: globalStats.average_score || 0,
                      },
                    ]}
                  >
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#ffc658" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
