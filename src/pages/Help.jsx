import logo from "../assets/spa-stones.png";
import "./Help.css";

function Help() {
	return (
		<div className="help-page">
			<div className="help-container">
				{/* LEFT SIDE - Help Content */}
				<div className="help-content-section">
					<section className="getting-started-card">
						<h3>Getting Started</h3>
						<p>
							Welcome to your Personal Event Planner! This guide will help you
							navigate the app.
						</p>
					</section>

					<section>
						<h3>How to Register</h3>
						<ul>
							<li>Click "Register" on the navigation bar</li>
							<li>Fill in your name, email, username, and password</li>
							<li>Make sure to use a valid email address</li>
						</ul>
					</section>

					<section>
						<h3>How to Create Events</h3>
						<ul>
							<li>After logging in, click "Add Event"</li>
							<li>Fill in event name, date, and time</li>
							<li>Add description and location details</li>
							<li>Use "Block dates on year view" to color-code events</li>
						</ul>
					</section>

					<section>
						<h3>Year View Calendar</h3>
						<ul>
							<li>Switch between Month and Year views</li>
							<li>Click dates to color-block holidays or time off</li>
							<li>Color categories: Personal, Holiday, Medical, Work</li>
							<li>View all your events on the Dashboard</li>
							<li>Click Edit to modify event details</li>
							<li>Click Delete to remove events</li>
						</ul>
					</section>

					<section>
						<h3>Tips for Organization</h3>
						<ul>
							<li>Add events as soon as you schedule them</li>
							<li>Include detailed descriptions for important events</li>
							<li>Check your dashboard regularly</li>
						</ul>
					</section>
				</div>

				{/* RIGHT SIDE - Hero Image */}
				<div className="help-hero-section">
					<img
						src={logo}
						alt="Spa Stones"
						className="help-hero-image"
					/>
				</div>
			</div>

			{/* Footer */}
			<footer className="footer">
				<div className="footer-content">
					<div className="footer-about">
						<h3>
							<strong>Event Planner</strong>
						</h3>
						<p>Your simple, beautiful event management solution.</p>
					</div>
					<div className="footer-links">
						<h4>
							<strong>Follow Us</strong>
						</h4>
						<div className="social-links">
							<a
								href="https://github.com"
								aria-label="GitHub"
								target="_blank"
								rel="noopener noreferrer"
							>
								<span className="social-icon github-icon"></span> GitHub
							</a>
							<a
								href="https://linkedin.com"
								aria-label="LinkedIn"
								target="_blank"
								rel="noopener noreferrer"
							>
								<span className="social-icon linkedin-icon"></span> LinkedIn
							</a>
							<a
								href="https://instagram.com"
								aria-label="Instagram"
								target="_blank"
								rel="noopener noreferrer"
							>
								<span className="social-icon instagram-icon"></span> Instagram
							</a>
						</div>
					</div>
				</div>
				<div className="footer-bottom">
					<p>
						© 2026 Event Planner | Developed by Gráinne Riordan | React Capstone
						Project
					</p>
				</div>
			</footer>
		</div>
	);
}

export default Help;
