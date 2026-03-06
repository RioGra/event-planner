function Login() {
	return (
		<div className="login-page">
			<h2>Login</h2>
			<form>
				<div>
					<label>Email or Username:</label>
					<input
						type="text"
						placeholder="Enter your email or username"
					/>
				</div>

				<div>
					<label>Password:</label>
					<input
						type="password"
						placeholder="Enter your password"
					/>
				</div>

				<button type="submit">Login</button>
			</form>

			<p>
				Don't have an account? <a href="#register">Register here</a>
			</p>
		</div>
	);
}

export default Login;
