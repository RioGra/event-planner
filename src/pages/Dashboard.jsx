import { useEvents } from "../context/EventContext";

function Dashboard() {
	const { events } = useEvents();

	return (
		<div className="dashboard-page">
			<h2>My Dashboard</h2>
			<p>Welcome back! Here are your upcoming events:</p>

			<div className="events-list">
				{events.length === 0 ? (
					<p>No events yet. Add your first event!</p>
				) : (
					events.map((event) => (
						<div
							key={event.id}
							className="event-item"
						>
							<h3>{event.name}</h3>
							<p>
								<strong>Date:</strong> {event.date}
							</p>
							<p>
								<strong>Time:</strong> {event.time}
							</p>
							<p>
								<strong>Description:</strong> {event.description}
							</p>
							<p>
								<strong>Location:</strong> {event.location}
							</p>
						</div>
					))
				)}
			</div>
		</div>
	);
}

export default Dashboard;
