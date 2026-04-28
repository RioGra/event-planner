import { Link, useNavigate } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import logo from "../assets/spa-stones.png";
import "./Header.css";

function Header() {
	const { isLoggedIn, currentUser, logout } = useAuth();
	const navigate = useNavigate();
	const [expanded, setExpanded] = useState(false);

	const handleLogout = () => {
		logout();
		navigate("/");
		setExpanded(false); // Close menu after logout
	};

	const closeMenu = () => {
		setExpanded(false); // Close menu when link clicked
	};

	return (
		<Navbar
			bg="light"
			expand="lg"
			sticky="top"
			className="custom-navbar"
			expanded={expanded}
			onToggle={setExpanded}
		>
			<Container>
				<Navbar.Brand
					as={Link}
					to="/"
					className="logo"
					onClick={closeMenu}
				>
					<img
						src={logo}
						alt="Event Planner Logo"
						className="navbar-logo"
					/>
					Event Planner
				</Navbar.Brand>
				<Navbar.Toggle aria-controls="basic-navbar-nav" />
				<Navbar.Collapse id="basic-navbar-nav">
					<Nav className="ms-auto">
						{isLoggedIn && (
							<Nav.Link
								as={Link}
								to="/dashboard"
								onClick={closeMenu}
							>
								Dashboard
							</Nav.Link>
						)}
						{isLoggedIn && (
							<Nav.Link
								as={Link}
								to="/add-event"
								onClick={closeMenu}
							>
								Add Event
							</Nav.Link>
						)}
						<Nav.Link
							as={Link}
							to="/help"
							onClick={closeMenu}
						>
							Help
						</Nav.Link>
						{isLoggedIn ? (
							<>
								<span className="welcome-message nav-link">
									Welcome, {currentUser?.username || "User"}
								</span>
								<Nav.Link
									onClick={handleLogout}
									className="btn-logout"
									style={{ cursor: "pointer" }}
								>
									Logout
								</Nav.Link>
							</>
						) : (
							<>
								<Nav.Link
									as={Link}
									to="/login"
									className="btn-login"
									onClick={closeMenu}
								>
									Login
								</Nav.Link>
								<Nav.Link
									as={Link}
									to="/register"
									className="btn-register"
									onClick={closeMenu}
								>
									Register
								</Nav.Link>
							</>
						)}
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
}

export default Header;
