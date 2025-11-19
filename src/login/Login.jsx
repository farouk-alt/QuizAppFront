import { loginauthenticateAndSaveStudentUser } from "../api/api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [credentials, setCredentials] = useState({
    login: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({
      ...credentials,
      [name]: value,
    });
  };
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const response = await loginauthenticateAndSaveStudentUser(credentials);
  
      if (response.success) {
        toast.success(`Welcome, ${response.username || "User"}!`, {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "colored",
        });
        localStorage.setItem("login",response.username);
        localStorage.setItem("fieldId",response.field_id);
        localStorage.setItem("name",response.name);

        console.log(+localStorage.getItem("fieldId"));
        navigate("/home");
        
      } else {
        toast.error(`Login failed: ${response.message || "Invalid credentials"}`, {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "colored",
        });
      }
    } catch (error) {
      // Handle unexpected or network errors
      toast.error(`An error occurred: ${error.message}`, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });
    }
  };
  
  
  
  return (
    <div className="login-container">
      <div className="logo-container">
        <img
          src="logo.png"
          alt="IGA Logo"
          className="logo"
          loading="lazy"
        />
      </div>
      <div className="login-box">
        <form onSubmit={handleSubmit}>
          <label htmlFor="login">Entrez votre login :</label>
          <input
            type="text"
            id="login"
            placeholder="Votre login"
            name="login"
            value={credentials.login}
            onChange={handleChange}
            required
          />

          <label htmlFor="password">Entrez le mot de passe :</label>
          <input
            type="password"
            id="password"
            placeholder="Votre mot de passe"
            name="password"
            value={credentials.password}
            onChange={handleChange}
            required
          />

          <button type="submit">login</button>
        </form>
        <ToastContainer />
      </div>
    </div>
  );
};

export default Login;
