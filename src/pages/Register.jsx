import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Footer from "../components/Footer";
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

		const result = register(formData);
		if (result.success) {
			alert(result.message);
			navigate("/login");
		} else {
			alert(result.message);
		}
	};

	return (
		<div className="register-page">
			<main className="register-card">
				<div className="register-left">
					<h2>Create Account</h2>

					{/* Form submission triggers handleSubmit function*/}
					<form onSubmit={handleSubmit}>
						<div>
							<label htmlFor="name">Name:</label>
							<input
								id="name"
								type="text"
								name="name"
								value={formData.name}
								onChange={handleChange}
								placeholder="Enter your name"
								required
							/>
						</div>

						<div>
							<label htmlFor="email">Email:</label>
							<input
								id="email"
								type="email"
								name="email"
								value={formData.email}
								onChange={handleChange}
								placeholder="Enter your email"
								required
							/>
						</div>

						<div>
							<label htmlFor="username">Username:</label>
							<input
								id="username"
								type="text"
								name="username"
								value={formData.username}
								onChange={handleChange}
								placeholder="Choose a username"
								required
							/>
						</div>

						<div>
							<label htmlFor="password">Password:</label>
							<input
								id="password"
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
						Already have an account? <Link to="/login">Login here</Link>
					</p>
				</div>

				{/* RIGHT SIDE - Image/Illustration */}
				<div className="register-right">
					<div className="register-illustration">
						<h1>Join Us!</h1>
						<img
							src={logo}
							alt="Spa Stones"
							className="register-logo"
						/>
						<p>Start planning your perfect events</p>
					</div>
				</div>
			</main>

			{/* Footer */}
			<Footer variant="simple" />
		</div>
	);
}

export default Register;
