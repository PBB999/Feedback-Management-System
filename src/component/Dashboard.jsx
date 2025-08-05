import  { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Logo from "../assets/logo2.png";
import { useNavigate } from "react-router-dom";

const FeedbackForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState({});
  const [questions, setQuestions] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();
  const userData = location.state?.userData;
  const totalSteps = questions.length; // Use the length of questions for total steps

  const handleLogout = () => {
    navigate("/");
  };

  const handleNextStep = () => {
    setCurrentStep((prevStep) => prevStep + 1);
  };

  const handlePrevStep = () => {
    setCurrentStep((prevStep) => prevStep - 1);
  };












  

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("/setupProxy.js", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prn: userData?.id, // Use the student ID as the PRN
          roll: userData?.id,
          name: userData?.sname,
          // Add other response fields as needed
          ...answers,
        }),
      });

      if (response.ok) {
        console.log("Feedback submitted successfully!");
        // Optionally, you can perform additional actions after successful submission
      } else {
        console.error("Failed to submit feedback");
      }
    } catch (error) {
      console.error("Error submitting feedback", error);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            prn: userData?.id, // Use the student ID as the PRN
            dob: userData?.sdob,
          }),
        });

        if (!response.ok) {
          console.error(
            "Failed to fetch questions. Server returned:",
            response.status,
            response.statusText
          );
          return;
        }

        const contentType = response.headers.get("content-type");
        const isJson = contentType && contentType.includes("application/json");

        if (!isJson) {
          console.error("Response is not JSON. Content-Type:", contentType);
          const text = await response.text();
          console.log("Response content:", text);
          return;
        }

        const data = await response.json();
        setQuestions([...data.practical_questions, ...data.theory_questions]);
      } catch (error) {
        console.error("Error fetching questions:", error);
      }
    };

    fetchQuestions();
  }, [userData]); // Fetch questions whenever userData changes

  const renderQuestions = () => {
    const currentQuestionSet = questions[currentStep - 1];

    if (!currentQuestionSet) {
      return null;
    }

    return (
      <>
        <div className="flex mb-4">
          <div className="w-1/2 mr-2">
            Teacher Name: {userData?.authenticated.teacher}
          </div>
          <div className="w-1/2 ml-2">
            Subject Name: {userData?.authenticated.subject}
          </div>
        </div>
        {currentQuestionSet.map((question, index) => (
          <div key={index} className="mb-4">
            <label
              htmlFor={`question${currentStep}_${index + 1}`}
              className="block text-sm font-medium text-gray-600"
            >
              {`Question ${index + 1}: ${question.text}`}
            </label>
            <div className="flex flex-col">
              {question.options.map((option) => (
                <div key={option} className="flex items-center mb-2">
                  <input
                    type="radio"
                    id={`question${currentStep}_${index + 1}-${option}`}
                    name={`question${currentStep}_${index + 1}`}
                    value={option}
                    onChange={(e) =>
                      setAnswers({
                        ...answers,
                        [`question${currentStep}_${index + 1}`]: e.target.value,
                      })
                    }
                  />
                  <label
                    htmlFor={`question${currentStep}_${index + 1}-${option}`}
                    className="ml-2"
                  >
                    {option}
                  </label>
                </div>
              ))}
            </div>
          </div>
        ))}
      </>
    );
  };

  return (
    <div className="container mx-auto p-4">
      <div className="bg-black text-white flex py-4 gap-5 px-3 justify h-22">
        <div className="flex items-end ">
          <img
            src={Logo}
            alt="College Logo"
            className="mr-4 h-20  font-serif  relative bottom-10"
          />
        </div>
        <div className="fixed bottom-1 right-10">
          <button
            onClick={handleScrollToTop}
            className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
          >
            Top
          </button>
        </div>

        <div>
          <h1 className="py-4 text-4xl font-serif">
            Sanjivani College Of Engineering, Kopargaon <br />
          </h1>
        </div>
        <div className="w-1/2 flex flex-col items-end text-left font-serif">
          <h1>
            Name :- {userData?.authenticated.sname} <br /> UIT NO.{" "}
            {userData?.authenticated.id} <br />
            DEPT :- {userData?.authenticated.sdepart} <br />
            Class :-{userData?.authenticated.sclass}{" "}
            {userData?.authenticated.sdiv}
          </h1>
          <button
            onClick={handleLogout}
            type="button"
            className="btn py-1 px-2 bg-gradient-to-br from-purple-500 to-yellow-500 border-none outline-none rounded-full  cursor-pointer text-lg font-semibold  hover:bg-aqua"
          >
            <b>Log Out</b>
          </button>
        </div>
      </div>
      <h2 className="text-2xl font-semibold mb-6 text-center font-serif">
        {" "}
        Student Feedback Form
      </h2>
      <div className="  mt-10 p-8 bg-white rounded-md shadow-md w-3/4 mx-32">
        <form onSubmit={handleSubmit}>
          {renderQuestions()}

          <div className="flex items-center justify-between">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={handlePrevStep}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              >
                Previous
              </button>
            )}

            {currentStep < totalSteps ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              >
                Submit
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;
