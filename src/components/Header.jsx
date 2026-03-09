import { Link } from "react-router-dom";
//import "./Header.css"; styling add later

function Header() {
	return (
		<header className="header">
			<div className="header-container">
				<h1 className="logo">Event Planner</h1>
				<nav className="nav">
					<Link to="/login">Login</Link>
					<Link to="/register">Register</Link>
					<Link to="/dashboard">Dashboard</Link>
					<Link to="/add-event">Add Event</Link>
					<Link to="/help">Help</Link>
				</nav>
			</div>
		</header>
	);
}

export default Header;
