function Dashboard() {
	// Dummy event data just to see the structure
	const dummyEvents = [
		{ id: 1, name: "Team Meeting", date: "2026-03-10", time: "10:00 AM" },
		{ id: 2, name: "Dentist Appointment", date: "2026-03-12", time: "2:00 PM" },
		{ id: 3, name: "Birthday Party", date: "2026-03-15", time: "6:00 PM" },
	];

	return (
		<div className="dashboard-page">
			<h2>My Dashboard</h2>
			<p>Welcome back! Here are your upcoming events:</p>

			<div className="events-list">
				{dummyEvents.map((event) => (
					<div
						key={event.id}
						className="event-item"
					>
						<h3>{event.name}</h3>
						<p>Date: {event.date}</p>
						<p>Time: {event.time}</p>
					</div>
				))}
			</div>
		</div>
	);
}

export default Dashboard;
