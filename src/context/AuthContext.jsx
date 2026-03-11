// Import React hooks: createContext (creates global data store), useState (creates component memory), useContext (accesses global data)
import { createContext, useState, useContext } from "react";

// Create AuthContext
const AuthContext = createContext();
// AuthProvider component to wrap around app and provide auth state and functions

// Stores all registered users, current user info, and login status in state
export function AuthProvider({ children }) {
	const [users, setUsers] = useState([]);
	const [currentUser, setCurrentUser] = useState(null);
	const [isLoggedIn, setIsLoggedIn] = useState(false);

	// Register, login, and logout functions
	const register = (userData) => {
		const newUser = {
			...userData,
			id: Date.now(),
		};
		setUsers([...users, newUser]);
		return { success: true, message: "Registration successful!" };
	};
	// Checks credentials and logs in user if valid, otherwise returns error message
	const login = (username, password) => {
		const user = users.find(
			(u) =>
				(u.username === username || u.email === username) &&
				u.password === password,
		);

		if (user) {
			setCurrentUser(user);
			setIsLoggedIn(true);
			return { success: true, message: "Login successful!" };
		}
		// If no matching user found, return error message

		return { success: false, message: "Invalid credentials!" };
	};

	const logout = () => {
		setCurrentUser(null);
		setIsLoggedIn(false);
	};
	return (
		<AuthContext.Provider
			value={{ users, currentUser, isLoggedIn, register, login, logout }}
		>
			{children}
		</AuthContext.Provider>
	);
}

// Custom hook to easily access auth from any component
export function useAuth() {
	return useContext(AuthContext);
}
