import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import "./Footer.css";

function Footer({ variant = "full" }) {
	// Simple footer for Login, Register, AddEvent
	if (variant === "simple") {
		return (
			<footer className="footer">
				<div className="footer-bottom">
					<p>
						© 2026 Event Planner | Developed by Gráinne Riordan | React Capstone
						Project
					</p>
				</div>
			</footer>
		);
	}

	// Full footer for Home, Help
	return (
		<footer className="footer">
			<div className="footer-content">
				<div className="footer-about">
					<h3>
						<strong>Event Planner</strong>
					</h3>
					<p>Plan simply. Stay organised.</p>
				</div>
				<div className="footer-links">
					<div className="social-links">
						<a
							href="https://github.com"
							aria-label="GitHub"
							target="_blank"
							rel="noopener noreferrer"
						>
							<FaGithub
								size={32}
								style={{ color: "#e65a1e" }}
							/>
						</a>
						<a
							href="https://x.com"
							aria-label="X (Twitter)"
							target="_blank"
							rel="noopener noreferrer"
						>
							<FaXTwitter
								size={32}
								style={{ color: "#e65a1e" }}
							/>
						</a>
						<a
							href="https://instagram.com"
							aria-label="Instagram"
							target="_blank"
							rel="noopener noreferrer"
						>
							<FaInstagram
								size={32}
								style={{ color: "#e65a1e" }}
							/>
						</a>
						<a
							href="https://linkedin.com"
							aria-label="LinkedIn"
							target="_blank"
							rel="noopener noreferrer"
						>
							<FaLinkedin
								size={32}
								style={{ color: "#e65a1e" }}
							/>
						</a>
					</div>
				</div>
			</div>
			<div className="footer-quote">
				<p className="quote-text">
					"Simplicity is the ultimate sophistication."
				</p>
				<p className="quote-author">- Leonardo da Vinci</p>
			</div>
			<div className="footer-bottom">
				<p>
					© 2026 Event Planner | Developed by Gráinne Riordan | React Capstone
					Project
				</p>
			</div>
		</footer>
	);
}

export default Footer;
