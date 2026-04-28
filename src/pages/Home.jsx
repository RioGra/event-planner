import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import logo from "../assets/spa-stones.png";
import "./Home.css";

function Home() {
	return (
		<div className="home-page">
			<main className="hero-section">
				<img
					src={logo}
					alt=""
					className="home-logo"
				/>
				<img
					src={logo}
					alt=""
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
			</main>

			{/* Footer */}
			<Footer />
		</div>
	);
}

export default Home;
