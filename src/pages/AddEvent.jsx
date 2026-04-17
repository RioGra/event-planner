//import necessary hooks and context
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import logo from "../assets/spa-stones.png";
import "./AddEvent.css";

// AddEvent component for adding new events
function AddEvent() {
	const navigate = useNavigate();
	const { id } = useParams(); //Get ID from URL
	const { events, addEvent, updateEvent } = useEvents(); //Get both and update function

	//Create form state to hold input values (load from localStorage if available and not editing)
	const [formData, setFormData] = useState(() => {
		// If editing an event, don't load draft (will be loaded by useEffect below)
		if (id) {
			return {
				name: "",
				date: "",
				endDate: "",
				time: "",
				description: "",
				location: "",
				blockYearView: false,
				blockColor: "#ffa07a",
			};
		}
		// Load draft from localStorage for new events
		const savedDraft = localStorage.getItem("eventPlanner_draftEvent");
		if (savedDraft) {
			return JSON.parse(savedDraft);
		}
		return {
			name: "",
			date: "",
			endDate: "",
			time: "",
			description: "",
			location: "",
			blockYearView: false,
			blockColor: "#ffa07a",
		};
	});

	// Load event data if editing (when ID exists)
	useEffect(() => {
		if (id) {
			const eventToEdit = events.find((event) => event.id === parseInt(id));
			if (eventToEdit) {
				setFormData({
					name: eventToEdit.name,
					date: eventToEdit.date,
					endDate: eventToEdit.endDate || "",
					time: eventToEdit.time,
					description: eventToEdit.description,
					location: eventToEdit.location,
					blockYearView: eventToEdit.blockYearView || false,
					blockColor: eventToEdit.blockColor || "#ffa07a",
				});
			}
		}
	}, [id, events]);

	// Auto-save draft to localStorage as user types (only for new events, not edits)
	useEffect(() => {
		if (!id) {
			localStorage.setItem("eventPlanner_draftEvent", JSON.stringify(formData));
		}
	}, [formData, id]);

	// Handle input changes and update form state
	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	// Handle form submission, add event to context, and navigate back to dashboard
	const handleSubmit = (e) => {
		e.preventDefault();
		if (id) {
			updateEvent(parseInt(id), formData); //Update existing event using context function
		} else {
			addEvent(formData); //Add new event using context function
			// Clear draft from localStorage after successful submission
			localStorage.removeItem("eventPlanner_draftEvent");
		}
		// Navigate to year view if block dates was checked
		if (formData.blockYearView) {
			navigate("/dashboard?view=year");
		} else {
			navigate("/dashboard");
		}
	};
	// Render form for adding new event
	return (
		<div className="add-event-page">
			<div className="add-event-container">
				{/* LEFT SIDE - Form */}
				<div className="add-event-form-section">
					<h2>{id ? "Edit Event" : "Add New Event"}</h2>
					<form onSubmit={handleSubmit}>
						<div className="date-row">
							<div className="date-field">
								<label>Event Name:</label>
								<input
									type="text"
									name="name"
									value={formData.name}
									onChange={handleChange}
									placeholder="Enter event name"
									required
								/>
							</div>

							<div className="date-field">
								<label>Location:</label>
								<input
									type="text"
									name="location"
									value={formData.location}
									onChange={handleChange}
									placeholder="Enter location"
									required
								/>
							</div>
						</div>

						<div className="date-row">
							<div className="date-field">
								<label>Start Date:</label>
								<input
									type="date"
									name="date"
									value={formData.date}
									onChange={handleChange}
									required
								/>
							</div>

							<div className="date-field">
								<label>End Date (optional):</label>
								<input
									type="date"
									name="endDate"
									value={formData.endDate}
									onChange={handleChange}
									placeholder="Leave empty for single-day event"
								/>
							</div>
						</div>

						<div className="date-row">
							<div className="date-field">
								<label>Time:</label>
								<input
									type="time"
									name="time"
									value={formData.time}
									onChange={handleChange}
									required
								/>
							</div>

							<div className="date-field">
								<label className="checkbox-label">
									<input
										type="checkbox"
										name="blockYearView"
										checked={formData.blockYearView}
										onChange={(e) =>
											setFormData({
												...formData,
												blockYearView: e.target.checked,
											})
										}
									/>
									Block dates on year view
								</label>

								{formData.blockYearView && (
									<div className="color-picker-inline">
										<select
											name="blockColor"
											value={formData.blockColor}
											onChange={handleChange}
										>
											<option value="#ffa07a">Personal (Coral)</option>
											<option value="#ffb3d9">Holiday (Pink)</option>
											<option value="#c9b3f5">Medical (Lavender)</option>
											<option value="#a8d5ba">Work (Green)</option>
										</select>
									</div>
								)}
							</div>
						</div>

						<div>
							<label>Description:</label>
							<textarea
								name="description"
								value={formData.description}
								onChange={handleChange}
								placeholder="Enter event description"
								rows="2"
								required
							></textarea>
						</div>

						<button type="submit">{id ? "Update Event" : "Add Event"}</button>
					</form>
				</div>

				{/* RIGHT SIDE - Huge Hero Image */}
				<div className="add-event-hero-section">
					<img
						src={logo}
						alt="Spa Stones"
						className="add-event-hero-image"
					/>
				</div>
			</div>

			{/* Footer */}
			<footer className="footer">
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

export default AddEvent;
