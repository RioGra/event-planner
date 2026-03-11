import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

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
			<h2>Login</h2>

			{/* Form triggers handleSubmit when submitted */}
			<form onSubmit={handleSubmit}>
				<div>
					<label>Email or Username:</label>
					<input
						type="text"
						name="username"
						value={formData.username}
						onChange={handleChange}
						placeholder="Enter your email or username"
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
						placeholder="Enter your password"
						required
					/>
				</div>

				<button type="submit">Login</button>
			</form>
			{/* Link to register page for new users */}
			<p>
				Don't have an account? <a href="/register">Register here</a>
			</p>
		</div>
	);
}

export default Login;
