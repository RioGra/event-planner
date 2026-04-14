// Import React hooks: createContext (creates global data store),
// useState (creates component memory), useContext (accesses global data), useEffect (side effects)
import { createContext, useState, useContext, useEffect } from "react";

// Create EventContext
const EventContext = createContext();

// Default sample events (used only if localStorage is empty)
const defaultEvents = [
	{
		id: 1,
		name: "Team Meeting",
		date: "2026-03-10",
		time: "10:00",
		description: "Quarterly review",
		location: "Office",
	},
	{
		id: 2,
		name: "Dentist Appointment",
		date: "2026-03-12",
		time: "14:00",
		description: "Regular checkup",
		location: "Downtown Dental",
	},
	{
		id: 3,
		name: "Birthday Party",
		date: "2026-03-15",
		time: "18:00",
		description: "Sarah's birthday",
		location: "My House",
	},
];

export function EventProvider({ children }) {
	// Load events from localStorage or use defaults
	const [events, setEvents] = useState(() => {
		const savedEvents = localStorage.getItem("eventPlanner_events");
		return savedEvents ? JSON.parse(savedEvents) : defaultEvents;
	});

	// Save events to localStorage whenever they change
	useEffect(() => {
		localStorage.setItem("eventPlanner_events", JSON.stringify(events));
	}, [events]);
	// Add, delete, and update event functions
	const addEvent = (event) => {
		const newEvent = {
			...event,
			id: Date.now(),
		};
		setEvents([...events, newEvent]);
	};

	const deleteEvent = (id) => {
		setEvents(events.filter((event) => event.id !== id));
	};

	const updateEvent = (id, updatedEvent) => {
		setEvents(
			events.map((event) =>
				event.id === id ? { ...event, ...updatedEvent } : event,
			),
		);
	};
	// Provide events and functions to children components
	return (
		<EventContext.Provider
			value={{ events, addEvent, deleteEvent, updateEvent }}
		>
			{children}
		</EventContext.Provider>
	);
}

// Custom hook to easily access events from any component
export function useEvents() {
	return useContext(EventContext);
}
