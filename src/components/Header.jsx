import { Link, useNavigate } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/spa-stones.png";
import "./Header.css";

function Header() {
	const { isLoggedIn, currentUser, logout } = useAuth();
	const navigate = useNavigate();

	const handleLogout = () => {
		logout();
		navigate("/");
	};

	return (
		<Navbar
			bg="light"
			expand="lg"
			sticky="top"
			className="custom-navbar"
		>
			<Container>
				<Navbar.Brand
					as={Link}
					to="/"
					className="logo"
				>
					<img
						src={logo}
						alt="Logo"
						className="navbar-logo"
					/>
					Event Planner
				</Navbar.Brand>
				<Navbar.Toggle aria-controls="basic-navbar-nav" />
				<Navbar.Collapse id="basic-navbar-nav">
					<Nav className="ms-auto">
						<Nav.Link
							as={Link}
							to="/dashboard"
						>
							Dashboard
						</Nav.Link>
						<Nav.Link
							as={Link}
							to="/add-event"
						>
							Add Event
						</Nav.Link>
						<Nav.Link
							as={Link}
							to="/help"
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
								>
									Login
								</Nav.Link>
								<Nav.Link
									as={Link}
									to="/register"
									className="btn-register"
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
