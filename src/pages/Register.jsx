// import necessary hooks and context
import { useState } from "react"; // for managing form input state
import { UNSAFE_useFogOFWarDiscovery, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/spa-stones.png";
import "./Register.css";

function Register() {
	// Get navigate function to redirect users to other pages
	const navigate = useNavigate();

	// Get register function from AuthContext to save new users
	const { register } = useAuth();

	// Create state to store form input values as user types
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		username: "",
		password: "",
	});

	// handleChange function runs every time user types in an input field and updates formData state
	const handleChange = (e) => {
		setFormData({
			...formData, // Keep existing form data
			[e.target.name]: e.target.value, // Update only the field that changed
		});
	};

	// handleSubmit function runs when user clicks Register button
	const handleSubmit = (e) => {
		e.preventDefault();

		const result = register(formData); //Save user to AuthContext
		//If registration successful, show message and go to login page
		if (result.success) {
			alert(result.message);
			navigate("/login"); // Redirect to login page
		}
	};

	return (
		<div className="register-page">
        <div className="register-card">

<div className="register-left"> 
			<h2>Create Account</h2>
			
			{/* Form submission triggers handleSubmit function*/}
			<form onSubmit={handleSubmit}>
				<div>
					<label>Name:</label>
					<input
						type="text"
						name="name"
						value={formData.name}
						onChange={handleChange}
						placeholder="Enter your name"
						required
					/>
				</div>

				<div>
					<label>Email:</label>
					<input
						type="email"
						name="email"
						value={formData.email}
						onChange={handleChange}
						placeholder="Enter your email"
						required
					/>
				</div>

				<div>
					<label>Username:</label>
					<input
						type="text"
						name="username"
						value={formData.username}
						onChange={handleChange}
						placeholder="Choose a username"
						required
					/>
				</div>

				<div>
					<label>Password:</label>
					<input
						type="password"
						name="password"
						value={formData.password}
						onChange={handleChange}
						placeholder="Choose a password"
						required
					/>
				</div>
				{/* Submit button - triggers form onSubmit */}
				<button type="submit">Register</button>
			</form>
 <p className="login-link">
          Already have an account? <a href="/login">Login here</a>
        </p>
      </div>

      {/* RIGHT SIDE - Image/Illustration */}
      <div className="register-right">
        <div className="register-illustration">
          <h1>Join Us!</h1>
          <img src={logo} alt="Spa Stones" className="register-logo" />
          <p>Start planning your perfect events</p>
		</div>
	</div>
	</div>
		
	{/* Footer */}
	<footer className="footer">
		<div className="footer-bottom">
			<p>© 2026 Event Planner | Developed by Gráinne Riordan | React Capstone Project</p>
		</div>
	</footer>
</div>
	);
}

export default Register;
