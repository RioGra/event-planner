import { createContext, useState, useContext, useEffect } from "react";

// Create AuthContext
const AuthContext = createContext();
// AuthProvider component to wrap around app and provide auth state and functions

// Stores all registered users, current user info, and login status in state
export function AuthProvider({ children }) {
	// Load users from localStorage or start with empty array
	const [users, setUsers] = useState(() => {
		const savedUsers = localStorage.getItem("eventPlanner_users");
		return savedUsers ? JSON.parse(savedUsers) : [];
	});
	// Load currentUser from localStorage or start with null
	const [currentUser, setCurrentUser] = useState(() => {
		const savedUser = localStorage.getItem("eventPlanner_currentUser");
		return savedUser ? JSON.parse(savedUser) : null;
	});
	// Load login state from localStorage or start with false
	const [isLoggedIn, setIsLoggedIn] = useState(() => {
		return localStorage.getItem("eventPlanner_isLoggedIn") === "true";
	});

	// Save users array to localStorage whenever it changes
	useEffect(() => {
		localStorage.setItem("eventPlanner_users", JSON.stringify(users));
	}, [users]);

	// Save auth state to localStorage whenever currentUser changes
	useEffect(() => {
		if (currentUser) {
			localStorage.setItem(
				"eventPlanner_currentUser",
				JSON.stringify(currentUser),
			);
			localStorage.setItem("eventPlanner_isLoggedIn", "true");
		} else {
			localStorage.removeItem("eventPlanner_currentUser");
			localStorage.removeItem("eventPlanner_isLoggedIn");
		}
	}, [currentUser]);

	// Register, login, and logout functions
	const register = (userData) => {
		// Always read from localStorage to get the latest users
		const savedUsers = localStorage.getItem("eventPlanner_users");
		const currentUsers = savedUsers ? JSON.parse(savedUsers) : [];

		// Check for duplicate email or username
		const duplicate = currentUsers.find(
			(u) => u.email === userData.email || u.username === userData.username,
		);
		if (duplicate) {
			return {
				success: false,
				message: "Email or username already registered!",
			};
		}

		const newUser = {
			...userData,
			id: Date.now(),
		};
		const updatedUsers = [...currentUsers, newUser];

		// Save to localStorage FIRST before updating state
		localStorage.setItem("eventPlanner_users", JSON.stringify(updatedUsers));

		setUsers(updatedUsers);
		return { success: true, message: "Registration successful!" };
	};
	// Checks credentials and logs in user if valid, otherwise returns error message
	const login = (username, password) => {
		// Read users directly from localStorage to ensure we have the latest data
		const savedUsers = localStorage.getItem("eventPlanner_users");
		const allUsers = savedUsers ? JSON.parse(savedUsers) : [];

		const user = allUsers.find(
			(u) =>
				(u.username === username || u.email === username) &&
				u.password === password,
		);

		if (user) {
			setCurrentUser(user);
			setIsLoggedIn(true);
			// Sync the users state with localStorage
			setUsers(allUsers);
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
