import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getTestsByCourse,
  getQuestionsByTest,
  getChoicesByQuestion,
  submitResponse,
  getStudentIdByLogin,
  markTestAsCompleted,
  storeStudentQuestionStats,
} from "../api/api"; 
import "./Quiz.css";
import Navbar from "../utils/Navbar";

const Quiz = () => {
  const navigate = useNavigate();
  const { course_id } = useParams(); 
  const [tests, setTests] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [choices, setChoices] = useState({});
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState({}); 
  const [score, setScore] = useState(0); // State to hold the score

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const testsData = await getTestsByCourse(course_id);
        setTests(testsData);
      } catch (error) {
        console.error("Error fetching tests:", error);
      }
    };
    fetchTests();
  }, [course_id]);

  useEffect(() => {
    const fetchQuestions = async () => {
      if (tests.length > 0) {
        const questionsData = [];
        for (const test of tests) {
          try {
            const questionsForTest = await getQuestionsByTest(test.testId);
            questionsData.push(...questionsForTest);
          } catch (error) {
            console.error("Error fetching questions for test:", error);
          }
        }
        setQuestions(questionsData);
      }
    };
    fetchQuestions();
  }, [tests]);

  useEffect(() => {
    const fetchChoices = async () => {
      if (questions.length > 0) {
        const choicesData = {};
        for (const question of questions) {
          try {
            const choicesForQuestion = await getChoicesByQuestion(
              question.questionId
            );
            choicesData[question.questionId] = choicesForQuestion;
          } catch (error) {
            console.error("Error fetching choices for question:", error);
          }
        }
        setChoices(choicesData);
      }
    };
    fetchChoices();
  }, [questions]);

  const handleOptionChange = (questionId, selectedOption) => {
    setAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionId]: selectedOption,
    }));
  };

  const handleMultipleChoiceChange = (questionId, selectedChoiceId) => {
    setAnswers((prevAnswers) => {
      const updatedAnswers = { ...prevAnswers };

      if (!updatedAnswers[questionId]) {
        updatedAnswers[questionId] = [];
      }

      if (updatedAnswers[questionId].includes(selectedChoiceId)) {
        updatedAnswers[questionId] = updatedAnswers[questionId].filter(
          (id) => id !== selectedChoiceId
        );
      } else {
        updatedAnswers[questionId] = [
          ...updatedAnswers[questionId],
          selectedChoiceId,
        ];
      }
      return updatedAnswers;
    });
  };

  // const handleSubmit = async () => {
  // const studentId = await getStudentIdByLogin(localStorage.getItem("login"));
  // const responses = [];
  // let totalScore = 0; 
  // const newFeedback = {}; 
  
  // for (const questionId in answers) {
  //   const answer = answers[questionId];
  
  //   if (Array.isArray(answer)) {
  //     if (answer.length > 0) {
  //       answer.forEach((choiceId) => {
  //         responses.push({
  //           questionId: parseInt(questionId),
  //           selectedChoiceId: choiceId,
  //         });
  //       });
  
  //       const correctChoices = choices[questionId]
  //         ?.filter((choice) => choice.is_correct)
  //         .map((choice) => choice.choice_id);
  
  //       const allSelectedCorrect = answer.every((choiceId) =>
  //         correctChoices.includes(choiceId)
  //       );
  //       const allCorrectSelected = correctChoices.every((choiceId) =>
  //         answer.includes(choiceId)
  //       );
  
  //       if (allSelectedCorrect && allCorrectSelected) {
  //         newFeedback[questionId] = "correct";
  //         totalScore++;
  //       } else {
  //         newFeedback[questionId] = "incorrect";
  //       }
  //     }
  //   } else if (answer !== undefined && answer !== null) {
  //     responses.push({
  //       questionId: parseInt(questionId),
  //       selectedChoiceId: answer,
  //     });
  
  //     const correctChoices = choices[questionId]?.filter(
  //       (choice) => choice.is_correct
  //     );
  //     if (correctChoices.some((choice) => choice.choice_id === answer)) {
  //       totalScore++;
  //       newFeedback[questionId] = "correct"; 
  //     } else {
  //       newFeedback[questionId] = "incorrect"; 
  //     }
  //   }
  // }
  
  // setFeedback(newFeedback); 
  // setScore(totalScore); // Set the score in state
  // const totalQuestions = questions.length;
  
  // const payload = {
  //   studentId: parseInt(studentId),
  //   responses,
  // };
  
  // try {
  //   const result = await submitResponse(payload);
  //   if (result.overallSuccess) {
  //     const markCompletedPayload = {
  //       studentId: parseInt(studentId),
  //       testId: tests[0]?.testId,
  //       score: totalScore,
  //     };
  
  //     const markCompletedResult = await markTestAsCompleted(
  //       markCompletedPayload
  //     );
  //     if (markCompletedResult.success) {
  //       console.log("Test marked as completed successfully");
  //     } else {
  //       console.error("Failed to mark test as completed");
  //     }
  
  //     // Navigate to FailPage if the score is less than the total questions
  //     if (totalScore / totalQuestions !== 1) {
  //       navigate('/fail', { 
  //         state: { 
  //           score: totalScore, 
  //           totalQuestions: totalQuestions, 
  //           testName: tests[0]?.testName 
  //         } 
  //       });
  //     } else {
  //       // Navigate to SuccessPage for perfect score
  //       navigate('/success', { state: { testName: tests[0]?.testName, score: totalScore } });
  //     }
  //   }
  // } catch (error) {
  //   console.error("Error during submission or marking test as completed:", error);
  // }
  // };
  
  const handleSubmit = async () => {
    const studentId = await getStudentIdByLogin(localStorage.getItem("login"));
    const responses = [];
    let totalScore = 0;
    const newFeedback = {};
  
    const currentDateMillis = Date.now(); // Capture the current timestamp for the answerDateMillis
  
    for (const questionId in answers) {
      const answer = answers[questionId];
      let isCorrect = false;
  
      if (Array.isArray(answer)) {
        if (answer.length > 0) {
          answer.forEach((choiceId) => {
            responses.push({
              questionId: parseInt(questionId),
              selectedChoiceId: choiceId,
            });
          });
  
          const correctChoices = choices[questionId]
            ?.filter((choice) => choice.is_correct)
            .map((choice) => choice.choice_id);
  
          const allSelectedCorrect = answer.every((choiceId) =>
            correctChoices.includes(choiceId)
          );
          const allCorrectSelected = correctChoices.every((choiceId) =>
            answer.includes(choiceId)
          );
  
          isCorrect = allSelectedCorrect && allCorrectSelected;
          newFeedback[questionId] = isCorrect ? "correct" : "incorrect";
  
          if (isCorrect) {
            totalScore++;
          }
        }
      } else if (answer !== undefined && answer !== null) {
        responses.push({
          questionId: parseInt(questionId),
          selectedChoiceId: answer,
        });
  
        const correctChoices = choices[questionId]?.filter(
          (choice) => choice.is_correct
        );
        isCorrect = correctChoices.some((choice) => choice.choice_id === answer);
        newFeedback[questionId] = isCorrect ? "correct" : "incorrect";
  
        if (isCorrect) {
          totalScore++;
        }
      }
  
      // Call the storeStudentQuestionStats function for each question after processing
      await storeStudentQuestionStats(
        studentId,
        questionId,
        isCorrect,
        currentDateMillis
      );
    }
  
    setFeedback(newFeedback);
    setScore(totalScore);
  
    const totalQuestions = questions.length;
  
    const payload = {
      studentId: parseInt(studentId),
      responses,
    };
    try {
        const result = await submitResponse(payload);
        if (result.overallSuccess) {
          const markCompletedPayload = {
            studentId: parseInt(studentId),
            testId: tests[0]?.testId,
            score: totalScore,
          };
      
          const markCompletedResult = await markTestAsCompleted(
            markCompletedPayload
          );
          if (markCompletedResult.success) {
            console.log("Test marked as completed successfully");
          } else {
            console.error("Failed to mark test as completed");
          }
      
          // Navigate to FailPage if the score is less than the total questions
          if (totalScore / totalQuestions !== 1) {
            navigate('/fail', { 
              state: { 
                score: totalScore, 
                totalQuestions: totalQuestions, 
                testName: tests[0]?.testName 
              } 
            });
          } else {
            // Navigate to SuccessPage for perfect score
            navigate('/success', { state: { testName: tests[0]?.testName, score: totalScore } });
          }
        }
      } catch (error) {
        console.error("Error during submission or marking test as completed:", error);
      }
  };
  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="main-container">
      <Navbar />
      <div className="quiz-container">
        <h1>Quiz: {tests[0]?.testName}</h1>

        {questions.length > 0 ? (
          questions.map((q) => (
            <div key={q.questionId} className="question-container">
              <p className="question-text">{q.questionText}</p>
              <div className="options-container">
                {q.questionType === "SingleChoice" || q.questionType === "YesNo"
                  ? choices[q.questionId]?.length > 0 &&
                    choices[q.questionId].map((option) => {
                      const isCorrect = submitted && option.is_correct;
                      const isIncorrect =
                        submitted &&
                        feedback[q.questionId] === "incorrect" &&
                        answers[q.questionId] === option.choice_id &&
                        !option.is_correct;

                      let inputStyle = {};
                      if (isCorrect) {
                        inputStyle = {
                          backgroundColor: "#4CAF50",
                          color: "#fff",
                        };
                      } else if (isIncorrect) {
                        inputStyle = {
                          backgroundColor: "#F44336",
                          color: "#fff",
                        };
                      }

                      return (
                        <label key={option.choice_id} className="option-label">
                          <input
                            type="radio"
                            name={`question-${q.questionId}`}
                            value={option.choice_id}
                            checked={answers[q.questionId] === option.choice_id}
                            onChange={() =>
                              handleOptionChange(q.questionId, option.choice_id)
                            }
                            style={inputStyle}
                          />
                          {option.choice_text}
                        </label>
                      );
                    })
                  : q.questionType === "MultipleChoice"
                  ? choices[q.questionId]?.length > 0 &&
                    choices[q.questionId].map((option) => {
                      const isCorrect = submitted && option.is_correct;
                      const isIncorrect =
                        submitted &&
                        feedback[q.questionId] === "incorrect" &&
                        answers[q.questionId]?.includes(option.choice_id) &&
                        !option.is_correct;

                      let inputStyle = {};
                      if (isCorrect) {
                        inputStyle = {
                          backgroundColor: "#4CAF50",
                          color: "#fff",
                        };
                      } else if (isIncorrect) {
                        inputStyle = {
                          backgroundColor: "#F44336",
                          color: "#fff",
                        };
                      }

                      return (
                        <label key={option.choice_id} className="option-label">
                          <input
                            type="checkbox"
                            name={`question-${q.questionId}`}
                            value={option.choice_id}
                            checked={
                              answers[q.questionId]?.includes(
                                option.choice_id
                              ) || false
                            }
                            onChange={() =>
                              handleMultipleChoiceChange(
                                q.questionId,
                                option.choice_id
                              )
                            }
                            style={inputStyle}
                          />
                          {option.choice_text}
                        </label>
                      );
                    })
                  : null}
              </div>
            </div>
          ))
        ) : (
          <p>Loading questions...</p>
        )}

        <div className="button-container">
          <button className="btn btn-secondary" onClick={handleCancel}>
            Annuler
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            Soumettre
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;