import { Link } from "react-router-dom";
import logo from "../assets/spa-stones.png";
import "./Home.css";

function Home() {
	return (
		<div className="home-page">
			<div className="hero-section">
				<img
					src={logo}
					alt="Event Planner Logo"
					className="home-logo"
				/>
				<img
					src={logo}
					alt="Event Planner Logo"
					className="home-logo-left"
				/>
				<h1>
					Organisation
					<br />
					at your fingertips!
				</h1>
				<p className="tagline">
					Plan with intention, not overwhelm. Our intuitive event planner brings
					clarity and calm to your days — all in one beautiful, seamless space
				</p>

				<Link
					to="/add-event"
					className="get-started-btn"
				>
					Create your first event
				</Link>

				<div className="features">
					<div className="feature">
						<span className="checkmark">✓</span>
						<span>Create Events</span>
					</div>
					<div className="feature">
						<span className="checkmark">✓</span>
						<span>Track Dates</span>
					</div>
					<div className="feature">
						<span className="checkmark">✓</span>
						<span>Stay Organized</span>
					</div>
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

export default Home;
