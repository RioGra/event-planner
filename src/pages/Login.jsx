import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Footer from "../components/Footer";
import logo from "../assets/spa-stones.png";
import "./Login.css";

function Login() {
	// Get navigate function to redirect user after successful login
	const navigate = useNavigate();

	// Get login function from AuthContext to check user credentials
	const { login } = useAuth();

	// Create state to store username and password as user types
	const [formData, setFormData] = useState({
		username: "",
		password: "",
	});

	// Updates state when user types in any input field
	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	// handleSubmit runs when user clicks Login and checks credentials
	const handleSubmit = (e) => {
		e.preventDefault();

		// Call login function from AuthContext with username and password
		const result = login(formData.username, formData.password);

		// If credentials match a registered user
		if (result.success) {
			alert(result.message);
			navigate("/dashboard");
		} else {
			alert(result.message);
		}
	};

	return (
		<div className="login-page">
			<main className="login-card">
				{/* LEFT SIDE - Image/Illustration */}
				<div className="login-left">
					<div className="login-illustration">
						<h1>Welcome Back!</h1>
						<img
							src={logo}
							alt="Spa Stones"
							className="login-logo"
						/>
						<p>Plan your events with ease and intention</p>
					</div>
				</div>

				{/* RIGHT SIDE - Login Form */}
				<div className="login-right">
					<h2>Login</h2>

					<form onSubmit={handleSubmit}>
						<div>
							<label htmlFor="username">Email or Username:</label>
							<input
								id="username"
								type="text"
								name="username"
								value={formData.username}
								onChange={handleChange}
								placeholder="Enter your email or username"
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
								placeholder="Enter your password"
								required
							/>
						</div>

						<button type="submit">Login</button>
					</form>

					<p className="register-link">
						Don't have an account? <Link to="/register">Register here</Link>
					</p>
				</div>
			</main>
			{/* Footer */}
			<Footer variant="simple" />
		</div>
	);
}

export default Login;
