import { createContext, useState, useContext, useEffect } from "react";
import { useAuth } from "./AuthContext";

// Create EventContext
const EventContext = createContext();

export function EventProvider({ children }) {
	// Get current logged-in user
	const { currentUser } = useAuth();

	// Load events from localStorage or start with empty array
	const [events, setEvents] = useState(() => {
		const savedEvents = localStorage.getItem("eventPlanner_events");
		return savedEvents ? JSON.parse(savedEvents) : [];
	});

	// Save events to localStorage whenever they change
	useEffect(() => {
		localStorage.setItem("eventPlanner_events", JSON.stringify(events));
	}, [events]);

	// Filter events to show only current user's events
	const userEvents = currentUser
		? events.filter((event) => event.userId === currentUser.id)
		: [];

	// Add, delete, and update event functions
	const addEvent = (event) => {
		const newEvent = {
			...event,
			id: Date.now(),
			userId: currentUser?.id, // Link event to current user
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
			value={{ events: userEvents, addEvent, deleteEvent, updateEvent }}
		>
			{children}
		</EventContext.Provider>
	);
}

// Custom hook to easily access events from any component
export function useEvents() {
	return useContext(EventContext);
}
