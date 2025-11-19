import axios from "axios";

export const loginauthenticateAndSaveStudentUser = async (userDetails) => {
  try {
    const response = await axios.post(
      `http://localhost:8081/api/suivi/authenticate`,
      userDetails,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    console.log("API Response log:", response.data);
    return response.data; // This will contain the structured response
  } catch (error) {
    // If the server responded with an error (e.g., 401, 500), handle it here
    if (error.response) {
      // Pass the server's response back to the caller
      return error.response.data;
    } else {
      // For network or unexpected errors, throw an exception
      throw new Error(error.message);
    }
  }
};

export const getSemestres = async () => {
  try {
    const response = await axios.get(`http://localhost:8081/api/suivi/semestres`, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.data.success) {
      return response.data.semesters ?? []; // Return an empty array if semesters are null
    }
    throw new Error("Failed to fetch semesters");
  } catch (error) {
    console.error("Error fetching semesters:", error.message);
    return []; // Return an empty array on failure
  }
};

export const getCoursesByFieldAndBySemester = async (field_id, semester_id) => {
  try {
    const response = await axios.post(
      "http://localhost:8081/api/suivi/courses",
      {
        field_id, // Send field_id in the request body
        semester_id, // Send semester_id in the request body
      },
      {
        headers: {
          "Content-Type": "application/json", // Ensure the header is set
        },
      }
    );
    console.log(response.data);
    if (response.data.success) {
      return response.data.courses;
    } else {
      throw new Error("Failed to fetch courses");
    }
  } catch (error) {
    if (error.response) {
      return error.response.data;
    } else {
      throw new Error(error.message);
    }
  }
};
export const getCoursesByField = async (field_id) => {
  try {
    const response = await axios.get(`http://localhost:8081/api/suivi/field/courses/${field_id}`, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.data.success) {
      return response.data.courses ?? []; // Return an empty array if courses are null
    }
    throw new Error("Failed to fetch courses");
  } catch (error) {
    console.error("Error fetching courses by field:", error.message);
    return []; // Return an empty array on failure
  }
};

export const getCourseById = async (course_id) => {
  try {
    const response = await axios.get(
      `http://localhost:8081/api/suivi/course/${course_id}`,
      {
        headers: {
          "Content-Type": "application/json", // Ensure the header is set
        },
      }
    );
    console.log(response.data);
    if (response.data.success) {
      return response.data.course;
    } else {
      throw new Error("Failed to fetch course");
    }
  } catch (error) {
    if (error.response) {
      return error.response.data;
    } else {
      throw new Error(error.message);
    }
  }
};


// Fetch tests by course ID
export const getTestsByCourse = async (course_id) => {
  try {
    const response = await axios.get(`http://localhost:8081/api/suivi/tests/${course_id}`, {
      headers: { "Content-Type": "application/json" },
    });
    console.log(response.data);
    
    if (response.data.success) {
      return response.data.tests ?? []; // Return tests or empty array
    }
    throw new Error("Failed to fetch tests");
  } catch (error) {
    console.error("Error fetching tests by course:", error.message);
    return []; // Return empty array on failure
  }
};

// Fetch choices by question ID
export const getChoicesByQuestion = async (question_id) => {
  try {
    const response = await axios.get(`http://localhost:8081/api/suivi/choices/${question_id}`, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.data.success) {
      return response.data.choices ?? []; // Return choices or empty array
    }
    throw new Error("Failed to fetch choices");
  } catch (error) {
    console.error("Error fetching choices by question:", error.message);
    return []; // Return empty array on failure
  }
};

// Fetch questions by test ID
export const getQuestionsByTest = async (test_id) => {
  try {
    const response = await axios.get(`http://localhost:8081/api/suivi/questions/${test_id}`, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.data.success) {
      return response.data.questions ?? []; // Return questions or empty array
    }
    throw new Error("Failed to fetch questions");
  } catch (error) {
    console.error("Error fetching questions by test:", error.message);
    return []; // Return empty array on failure
  }
};

export const getStudentIdByLogin = async (login) => {
  try {
    const response = await axios.get(`http://localhost:8081/api/suivi/student/${login}`, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.data.success) {
      return response.data.student_id ?? null; 
    }
    throw new Error("Failed to fetch student ID");
  }
  catch (error) {
    console.error("Error fetching student ID by login:", error.message);
    return null; // Return null on failure
  }
}

export const submitResponse = async (response) => {
  try {
    const res = await axios.post(`http://localhost:8081/api/suivi/submit-response`, response, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    console.log(res.data);
    
    return res.data; // Return the API response
  } catch (error) {
    if (error.response) {
      return error.response.data; // Return the error response from the server
    } else {
      throw new Error(error.message);
    }
  }
};

export const markTestAsCompleted = async (data) => {
  try {
    const response = await axios.post(
      `http://localhost:8081/api/suivi/mark-test-completed`,
      data,
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error("Error marking test as completed:", error.message);
    return { success: false, message: "Failed to mark test as completed" };
  }
};
export const storeStudentQuestionStats = async (studentId, questionId, isCorrect, answerDateMillis) => {
  try {
    const response = await axios.post(
      `http://localhost:8081/api/suivi/store/${studentId}/${questionId}/${isCorrect}/${answerDateMillis}`,
      {},
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    console.log(response.data);
    return response.data; // Return the API response
  } catch (error) {
    if (error.response) {
      return error.response.data; // Return the error response from the server
    } else {
      throw new Error(error.message);
    }
  }
};

export const getStudentStats = async (studentId) => {
  try {
    const response = await axios.get(
      `http://localhost:8081/api/suivi/dashboard/${studentId}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    console.log(response.data);
    if (response.data.success) {
      return response.data.studentStats ?? []; // Return an empty array if no stats found
    }
    throw new Error("Failed to fetch student stats");
  } catch (error) {
    console.error("Error fetching student stats:", error.message);
    return []; // Return empty array on failure
  }
};

//
// Fetch student test statistics by student ID
export const getStudentTestStats = async (studentId) => {
  try {
    const response = await axios.get(`http://localhost:8081/api/suivi/stats/tests/${studentId}`, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.data.success) {
      return response.data.testStats; // Return the test stats
    }
    throw new Error("Failed to fetch test statistics");
  } catch (error) {
    console.error("Error fetching student test stats:", error.message);
    return null; // Return null on failure
  }
};

// Fetch performance by course for a specific student
export const getPerformanceByCourse = async (studentId) => {
  try {
    const response = await axios.get(`http://localhost:8081/api/suivi/stats/performance/${studentId}`, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.data.success) {
      return response.data.performanceStats; // Return performance stats
    }
    throw new Error("Failed to fetch performance data");
  } catch (error) {
    console.error("Error fetching performance by course:", error.message);
    return null; // Return null on failure
  }
};

// Fetch question performance stats for a specific student
export const getQuestionPerformanceStats = async (studentId) => {
  try {
    const response = await axios.get(`http://localhost:8081/api/suivi/stats/questions/${studentId}`, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.data.success) {
      return response.data.questionStats; // Return question performance stats
    }
    throw new Error("Failed to fetch question performance stats");
  } catch (error) {
    console.error("Error fetching question performance stats:", error.message);
    return null; // Return null on failure
  }
};

// Fetch global statistics
export const getGlobalStats = async () => {
  try {
    const response = await axios.get(`http://localhost:8081/api/suivi/stats/global`, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.data.success) {
      return response.data.globalStats; // Return global stats
    }
    throw new Error("Failed to fetch global statistics");
  } catch (error) {
    console.error("Error fetching global stats:", error.message);
    return null; // Return null on failure
  }
};

export const updateProfilePicture = async (studentId, formData) => {
  try {
      const response = await axios.put(
          `http://localhost:8081/api/suivi/profile-picture/${studentId}`,
          formData, // Send the FormData with file
          {
              headers: {
                  'Content-Type': 'multipart/form-data' // Set the content type to multipart/form-data
              }
          }
      );
      return response.data; // Return the response data, including fileUrl
  } catch (error) {
      console.error('Error updating profile picture:', error);
      throw error;
  }
};



export const updatePassword = async (studentId, oldPassword, newPassword) => {
  try {
      const response = await axios.put(`http://localhost:8081/api/suivi/students/${studentId}/password`, null, {
          params: {
              oldPassword: oldPassword,
              newPassword: newPassword
          }
      });
      return response.data; // Return the response data
  } catch (error) {
      console.error('Error updating password:', error);
      throw error;
  }
};

export const getPicture = async (studentId) => {
  try {
    const response = await axios.get(`http://localhost:8081/api/suivi/student/picture/${studentId}`, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.data.success) {
      return response.data.profile_picture_url; // Return the file URL
    }
    throw new Error("Failed to fetch profile picture");
  } catch (error) {
    console.error("Error fetching profile picture:", error.message);
    return null; // Return null on failure
  }
};
