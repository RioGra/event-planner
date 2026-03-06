function Register() {
	return (
		<div className="register-page">
			<h2>Create Account</h2>
			<form>
				<div>
					<label>Name:</label>
					<input
						type="text"
						placeholder="Enter your name"
					/>
				</div>

				<div>
					<label>Email:</label>
					<input
						type="email"
						placeholder="Enter your email"
					/>
				</div>

				<div>
					<label>Username:</label>
					<input
						type="text"
						placeholder="Choose a username"
					/>
				</div>

				<div>
					<label>Password:</label>
					<input
						type="password"
						placeholder="Choose a password"
					/>
				</div>

				<button type="submit">Register</button>
			</form>
		</div>
	);
}

export default Register;
