import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Logo from "../assets/logo.jpg";
import "./index.css";

function Login() {
  const [prn, setPrn] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  //const [userData, setUserData] = useState(null);
   const navigate = useNavigate();

const handleLogin = async () => {
  try {
    setLoading(true);
    setError(null);
    const formattedBirthdate = new Date(birthdate)
      .toLocaleDateString("en-CA")
      .split("/")
      .reverse()
      .join("/");
    const dob = formattedBirthdate;

    const response = await axios.post(
      "http://127.0.0.1:8000/api/login-student",
      {
        prn,
        dob,
      }
    );

    if (response.data) {
      console.log("API response:", response.data);
      // Redirect to dashboard after successful login
       navigate("/dashboard", { state: { userData: response.data } });
    } else {
      setError("Invalid credentials. Please try again.");
    }
  } catch (error) {
    console.error("Error during login:", error);
    setError("An error occurred during login. Please try again later.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="flex min-h-screen justify-center items-center font-sans bg-gradient-to-br from-blue-500 to-green-500">
      <div className="wrapper w-96 bg-white border-2 border-white/50 backdrop-blur-md shadow-md rounded-lg p-5 text-black">
        <header className="text-center">
          <img src={Logo} alt="Logo" className="h-32 w-32 mx-auto" />
        </header>
        <form className="dark text-center">
          <h1 className="text-3xl text-center">
            Sanjivani College of Engineering Kopargaon
          </h1>
          <h3 className="text-lg pt-2">Student Feedback Form
            pass = 2000/10/22
            username = uit0000
          </h3>
          <div className="input-box">
            <input
              type="text"
              placeholder="Enter Your PRN Number"
              required
              className="w-full h-14 border-2 border-black rounded-full p-4 placeholder-black text-center"
              value={prn}
              onChange={(e) => setPrn(e.target.value)}
            />
          </div>
          <br />
          <div className="input-box">
            <input
              type="date"
              required
              className="w-full h-14 border-2 border-black rounded-full p-4 placeholder-black text-center"
              value={birthdate}
              onChange={(e) => setBirthdate(e.target.value)}
            />
          </div>
          {/* <p>
            <strong>Note *</strong>: Your Birth Date in{" "}
            <strong>YYYY/MM/DD</strong> Format.
          </p> */}
          <br />
          <button
            onClick={handleLogin}
            type="button"
            className="btn mt-8 bg-gradient-to-br from-purple-500 to-yellow-500 border-none outline-none rounded-full shadow-md cursor-pointer text-lg font-semibold w-full h-12 hover:bg-aqua"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {error && <p className="text-red-500 mt-2">{error}</p>}
        </form>
      </div>
    </div>
  );
}

export default Login;
