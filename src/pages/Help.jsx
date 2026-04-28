import Footer from "../components/Footer";
import logo from "../assets/spa-stones.png";
import "./Help.css";

function Help() {
	return (
		<div className="help-page">
			<main className="help-container">
				{/* LEFT SIDE - Help Content */}
				<div className="help-content-section">
					<h2 className="help-page-title">Help &amp; Support</h2>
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
			</main>

			{/* Footer */}
			<Footer />
		</div>
	);
}

export default Help;
