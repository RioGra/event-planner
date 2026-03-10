//import necessary hooks and context
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";

// AddEvent component for adding new events
function AddEvent() {
	const navigate = useNavigate();
	const { addEvent } = useEvents();

	//Create form state to hold input values
	const [formData, setFormData] = useState({
		name: "",
		date: "",
		time: "",
		description: "",
		location: "",
	});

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
		addEvent(formData);
		navigate("/dashboard");
	};
	// Render form for adding new event
	return (
		<div className="add-event-page">
			<h2>Add New Event</h2>
			<form onSubmit={handleSubmit}>
				<div>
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

				<div>
					<label>Date:</label>
					<input
						type="date"
						name="date"
						value={formData.date}
						onChange={handleChange}
						required
					/>
				</div>

				<div>
					<label>Time:</label>
					<input
						type="time"
						name="time"
						value={formData.time}
						onChange={handleChange}
						required
					/>
				</div>

				<div>
					<label>Description:</label>
					<textarea
						name="description"
						value={formData.description}
						onChange={handleChange}
						placeholder="Enter event description"
						rows="4"
						required
					></textarea>
				</div>

				<div>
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

				<button type="submit">Add Event</button>
			</form>
		</div>
	);
}

export default AddEvent;
