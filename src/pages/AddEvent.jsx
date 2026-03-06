function AddEvent() {
	return (
		<div className="add-event-page">
			<h2>Add New Event</h2>
			<form>
				<div>
					<label>Event Name:</label>
					<input
						type="text"
						placeholder="Enter event name"
					/>
				</div>

				<div>
					<label>Date:</label>
					<input type="date" />
				</div>

				<div>
					<label>Time:</label>
					<input type="time" />
				</div>

				<div>
					<label>Description:</label>
					<textarea
						placeholder="Enter event description"
						rows="4"
					></textarea>
				</div>

				<div>
					<label>Location:</label>
					<input
						type="text"
						placeholder="Enter location"
					/>
				</div>

				<button type="submit">Add Event</button>
			</form>
		</div>
	);
}

export default AddEvent;
