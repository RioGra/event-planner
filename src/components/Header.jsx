//import "./Header.css"; styling add later


function Header() {
	return (
		<header className="header">
			<div className="header-container">
				<h1 className="logo">Event Planner</h1>
				<nav className="nav">
					<a href="#dashboard">Dashboard</a>
					<a href="#add-event">Add Event</a>
					<a href="#help">Help</a>
				</nav>
			</div>
		</header>
	);
}

export default Header;
