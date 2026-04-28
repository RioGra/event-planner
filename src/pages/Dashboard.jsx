import { useState, useEffect } from "react";
import { useEvents } from "../context/EventContext";
import { useAuth } from "../context/AuthContext";
import { Card, Row, Col } from "react-bootstrap";
import { Link, useSearchParams, Navigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
	const { events, deleteEvent } = useEvents();
	const { isLoggedIn } = useAuth();
	const [searchParams] = useSearchParams();

	// Redirect unauthenticated users to login
	if (!isLoggedIn) {
		return <Navigate to="/login" />;
	}

	// Load view preferences from localStorage or use defaults
	const [viewMode, setViewMode] = useState(() => {
		const saved = localStorage.getItem("eventPlanner_viewPreferences");
		if (saved) {
			const prefs = JSON.parse(saved);
			return prefs.viewMode || "month";
		}
		return "month";
	});

	const [currentMonth, setCurrentMonth] = useState(() => {
		const saved = localStorage.getItem("eventPlanner_viewPreferences");
		if (saved) {
			const prefs = JSON.parse(saved);
			return prefs.currentMonth !== undefined
				? prefs.currentMonth
				: new Date().getMonth();
		}
		return new Date().getMonth();
	});

	const [currentYear, setCurrentYear] = useState(() => {
		const saved = localStorage.getItem("eventPlanner_viewPreferences");
		if (saved) {
			const prefs = JSON.parse(saved);
			return prefs.currentYear || new Date().getFullYear();
		}
		return new Date().getFullYear();
	});

	// Function to update selected date/month/year state (for future functionality)
	const [selectedDate, setSelectedDate] = useState(null);
	const [blockedDates, setBlockedDates] = useState({}); // Store colored dates

	// Check URL parameter to set initial view mode
	useEffect(() => {
		const view = searchParams.get("view");
		if (view === "year") {
			setViewMode("year");
		}
	}, [searchParams]);

	// Save view preferences to localStorage whenever they change
	useEffect(() => {
		const preferences = {
			viewMode,
			currentMonth,
			currentYear,
		};
		localStorage.setItem(
			"eventPlanner_viewPreferences",
			JSON.stringify(preferences),
		);
	}, [viewMode, currentMonth, currentYear]);

	// Color options for blocking dates
	const colorOptions = [
		"#ffa07a", //  Light Coral (holidays/special)
		"#ffb3d9", //  Rose Pink (personal)
		"#c9b3f5", //  Bright Lavender (medical)
		"#a8d5ba", //  Sage Green (work)
		null, // Clear (no color) - LAST
	];
	// Function call when date is clicked - toggle selection
	const handleDateClick = (day) => {
		if (selectedDate === day) {
			setSelectedDate(null); // Clicking same date again = show all events
		} else {
			setSelectedDate(day); // Select this date
		}
	};

	// Filter events based on selected date or time period
	const filteredEvents = selectedDate
		? selectedDate === "today"
			? events.filter((event) => {
					const today = new Date();
					const eventDate = new Date(event.date);
					return (
						eventDate.getDate() === today.getDate() &&
						eventDate.getMonth() === today.getMonth() &&
						eventDate.getFullYear() === today.getFullYear()
					);
				})
			: selectedDate === "week"
				? events.filter((event) => {
						const today = new Date();
						const weekFromNow = new Date(today);
						weekFromNow.setDate(today.getDate() + 7);
						const eventDate = new Date(event.date);
						return eventDate >= today && eventDate <= weekFromNow;
					})
				: events.filter((event) => {
						const eventDay = new Date(event.date);
						return (
							eventDay.getDate() === selectedDate &&
							eventDay.getMonth() === currentMonth &&
							eventDay.getFullYear() === currentYear
						);
					})
		: events;

	// Sort events by date (oldest first)
	const sortedEvents = [...filteredEvents].sort((a, b) => {
		return new Date(a.date) - new Date(b.date);
	});

	// Calculate stats for stat cards
	const getTodaysEvents = () => {
		const today = new Date();
		return events.filter((event) => {
			const eventDate = new Date(event.date);
			return (
				eventDate.getDate() === today.getDate() &&
				eventDate.getMonth() === today.getMonth() &&
				eventDate.getFullYear() === today.getFullYear()
			);
		}).length;
	};

	const getThisWeeksEvents = () => {
		const today = new Date();
		const weekFromNow = new Date(today);
		weekFromNow.setDate(today.getDate() + 7);

		return events.filter((event) => {
			const eventDate = new Date(event.date);
			return eventDate >= today && eventDate <= weekFromNow;
		}).length;
	};

	// Check if a specific date has any events/checks day/ month /year to match event date
	const hasEventsOnDate = (day) => {
		return events.some((event) => {
			const eventDay = new Date(event.date);
			return (
				eventDay.getDate() === day &&
				eventDay.getMonth() === currentMonth &&
				eventDay.getFullYear() === currentYear
			);
		});
	};
	// Navigate to previous month
	const goToPreviousMonth = () => {
		if (currentMonth === 0) {
			setCurrentMonth(11); // December
			setCurrentYear(currentYear - 1);
		} else {
			setCurrentMonth(currentMonth - 1);
		}
	};

	// Navigate to next month
	const goToNextMonth = () => {
		if (currentMonth === 11) {
			setCurrentMonth(0); // January
			setCurrentYear(currentYear + 1);
		} else {
			setCurrentMonth(currentMonth + 1);
		}
	};

	// Get the color for a date - combines manual blocks and event blocks
	const getDateBlockColor = (year, month, day) => {
		const dateKey = `${year}-${month}-${day}`;

		// First check manual blocks
		if (blockedDates[dateKey]) {
			return blockedDates[dateKey];
		}

		// Then check event-based blocks
		const targetDate = new Date(year, month, day);
		targetDate.setHours(0, 0, 0, 0); // Reset time to midnight for accurate comparison

		const blockingEvent = events.find((event) => {
			if (!event.blockYearView) return false;

			const startDate = new Date(event.date);
			startDate.setHours(0, 0, 0, 0);

			const endDate = event.endDate
				? new Date(event.endDate)
				: new Date(event.date);
			endDate.setHours(0, 0, 0, 0);

			// Check if targetDate is within the event's date range
			return targetDate >= startDate && targetDate <= endDate;
		});

		return blockingEvent ? blockingEvent.blockColor : null;
	};

	// Get month name from number
	const getMonthName = (monthNum) => {
		const months = [
			"January",
			"February",
			"March",
			"April",
			"May",
			"June",
			"July",
			"August",
			"September",
			"October",
			"November",
			"December",
		];
		return months[monthNum];
	};

	// Get number of days in a month
	const getDaysInMonth = (month, year) => {
		return new Date(year, month + 1, 0).getDate();
	};

	// Render Year View - all 12 months in columns
	const renderYearView = () => {
		const months = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

		// Handle click to cycle through colors
		const handleDateColorToggle = (e, monthIndex, day) => {
			e.preventDefault();
			e.stopPropagation();
			const dateKey = `${currentYear}-${monthIndex}-${day}`;
			const currentColor = blockedDates[dateKey];
			const currentIndex = colorOptions.indexOf(currentColor);
			const nextIndex = (currentIndex + 1) % colorOptions.length;
			const nextColor = colorOptions[nextIndex];

			setBlockedDates((prev) => {
				if (nextColor === null) {
					// Remove color
					const { [dateKey]: _, ...rest } = prev;
					return rest;
				} else {
					// Set new color
					return { ...prev, [dateKey]: nextColor };
				}
			});
		};
		return (
			<div className="year-view-wrapper">
				<div className="year-view-instruction">
					<span style={{ marginRight: "0.8rem" }}>Colour-code dates:</span>
					<span className="color-key">
						<span className="key-item">
							<span
								className="key-dot"
								style={{ backgroundColor: "#ffa07a" }}
							></span>
							Personal
						</span>
						<span className="key-item">
							<span
								className="key-dot"
								style={{ backgroundColor: "#ffb3d9" }}
							></span>
							Holiday
						</span>
						<span className="key-item">
							<span
								className="key-dot"
								style={{ backgroundColor: "#c9b3f5" }}
							></span>
							Medical
						</span>
						<span className="key-item">
							<span
								className="key-dot"
								style={{ backgroundColor: "#a8d5ba" }}
							></span>
							Work
						</span>
					</span>
				</div>
				<div className="year-view-container">
					{months.map((monthIndex) => (
						<div
							key={monthIndex}
							className={`year-month-column month-${monthIndex}`}
						>
							<div className="year-month-header">
								{getMonthName(monthIndex)}
							</div>
							<div className="year-dates">
								{Array.from(
									{ length: getDaysInMonth(monthIndex, currentYear) },
									(_, i) => i + 1,
								).map((day) => {
									const date = new Date(currentYear, monthIndex, day);
									const dayOfWeek = date.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
									const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
									const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

									// Check if this is today
									const today = new Date();
									const isToday =
										day === today.getDate() &&
										monthIndex === today.getMonth() &&
										currentYear === today.getFullYear();

									const hasEvent = events.some((event) => {
										const eventDate = new Date(event.date);
										return (
											eventDate.getDate() === day &&
											eventDate.getMonth() === monthIndex &&
											eventDate.getFullYear() === currentYear
										);
									});

									// Get color for this date (manual or event-based)
									const blockedColor = getDateBlockColor(
										currentYear,
										monthIndex,
										day,
									);

									// Get color class based on blocked color
									const getColorClass = () => {
										if (!blockedColor) return "";
										if (blockedColor === "#ffa07a") return "color-orange";
										if (blockedColor === "#ffb3d9") return "color-pink";
										if (blockedColor === "#c9b3f5") return "color-lavender";
										if (blockedColor === "#a8d5ba") return "color-sage";
										return "";
									};

									return (
										<div
											key={day}
											className={`year-date ${isWeekend ? "weekend" : ""} ${isToday ? "year-today" : ""} ${getColorClass()}`}
											onClick={(e) => handleDateColorToggle(e, monthIndex, day)}
											style={{
												cursor: "pointer",
											}}
										>
											<span className="day-number">{day}</span>
											<span
												className={`day-name ${isWeekend ? "weekend-day" : ""}`}
											>
												{dayNames[dayOfWeek]}
											</span>
											{hasEvent && !blockedColor && (
												<span className="year-event-dot">•</span>
											)}
										</div>
									);
								})}
							</div>
						</div>
					))}
				</div>
			</div>
		);
	};

	const handleDelete = (eventId) => {
		if (window.confirm("Are you sure you want to delete this event?")) {
			deleteEvent(eventId);
		}
	};

	return (
		<div className="dashboard-page">
			<main>
				<div className="dashboard-header">
					<h2>My Dashboard</h2>
					<p>Welcome back! Here's your overview.</p>
				</div>
				<div className="dashboard-container">
					{/* Stat Cards Row - Click to filter events */}
					<div className="stats-row">
						<div
							className="stat-card stat-card-total"
							onClick={() => {
								setViewMode("month");
								setSelectedDate(null);
							}}
							title="Click to show all events"
						>
							<div className="stat-number">{events.length}</div>
							<div className="stat-label">Total Events</div>
						</div>
						<div
							className="stat-card stat-card-week"
							onClick={() => {
								setViewMode("month");
								setSelectedDate("week");
							}}
							title="Click to show this week's events"
						>
							<div className="stat-number">{getThisWeeksEvents()}</div>
							<div className="stat-label">This Week</div>
						</div>
						<div
							className="stat-card stat-card-today"
							onClick={() => {
								setViewMode("month");
								setSelectedDate("today");
							}}
							title="Click to show today's events"
						>
							<div className="stat-number">{getTodaysEvents()}</div>
							<div className="stat-label">Today</div>
						</div>
					</div>
					{/* View Toggle Buttons */}
					<div className="view-toggle">
						<div className="view-toggle-left">
							<button
								className={`toggle-btn toggle-btn-month ${viewMode === "month" ? "active" : ""}`}
								onClick={() => setViewMode("month")}
							>
								Month View
							</button>
							<button
								className={`toggle-btn toggle-btn-year ${viewMode === "year" ? "active" : ""}`}
								onClick={() => setViewMode("year")}
							>
								Year View
							</button>
						</div>
						<Link
							to="/add-event"
							className="quick-add-btn"
						>
							+ Add Event
						</Link>
					</div>
					<div className="dashboard-content">
						{viewMode === "month" && (
							<div className="calendar-panel">
								<div
									style={{
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										marginBottom: "1rem",
									}}
								>
									<button
										onClick={goToPreviousMonth}
										style={{
											background: "none",
											border: "none",
											fontSize: "1.5rem",
											cursor: "pointer",
											color: "#6b7280",
										}}
									>
										◀
									</button>
									<h3>
										{getMonthName(currentMonth)} {currentYear}
									</h3>
									<button
										onClick={goToNextMonth}
										style={{
											background: "none",
											border: "none",
											fontSize: "1.5rem",
											cursor: "pointer",
											color: "#6b7280",
										}}
									>
										▶
									</button>
								</div>
								{/* Day headers: S M T W T F S */}
								<div className="calendar-grid">
									<div className="calendar-day-header">S</div>
									<div className="calendar-day-header">M</div>
									<div className="calendar-day-header">T</div>
									<div className="calendar-day-header">W</div>
									<div className="calendar-day-header">T</div>
									<div className="calendar-day-header">F</div>
									<div className="calendar-day-header">S</div>

									{/* Empty cells for days before month starts */}
									{Array.from(
										{ length: new Date(currentYear, currentMonth, 1).getDay() },
										(_, i) => (
											<div
												key={`empty-${i}`}
												className="calendar-date empty"
											></div>
										),
									)}

									{/* Date cells: dynamically generated based on current month */}
									{Array.from(
										{ length: getDaysInMonth(currentMonth, currentYear) },
										(_, i) => i + 1,
									).map((day) => {
										const today = new Date();
										const isToday =
											day === today.getDate() &&
											currentMonth === today.getMonth() &&
											currentYear === today.getFullYear();

										return (
											<div
												key={day}
												className={`calendar-date ${isToday ? "today" : ""} ${selectedDate === day ? "selected" : ""}`}
												onClick={() => handleDateClick(day)}
											>
												{day}
												{hasEventsOnDate(day) && (
													<span className="event-dot"></span>
												)}
											</div>
										);
									})}
								</div>

								{/* Today's Events Section */}
								<div className="today-section">
									<h3>Today's Events</h3>
									<div className="today-events-list">
										{getTodaysEvents() === 0 ? (
											<p className="no-events">No events scheduled for today</p>
										) : (
											events
												.filter((event) => {
													const eventDate = new Date(event.date);
													const today = new Date();
													return (
														eventDate.getDate() === today.getDate() &&
														eventDate.getMonth() === today.getMonth() &&
														eventDate.getFullYear() === today.getFullYear()
													);
												})
												.map((event) => (
													<div
														key={event.id}
														className="today-event-item"
													>
														<strong>{event.name}</strong> • {event.time} •{" "}
														{event.location}
													</div>
												))
										)}
									</div>
								</div>

								{/* Upcoming This Week Section */}
								<div className="upcoming-section">
									<h3>Upcoming This Week</h3>
									<div className="upcoming-list">
										{getThisWeeksEvents() === 0 ? (
											<p className="no-events">No upcoming events this week</p>
										) : (
											events
												.filter((event) => {
													const today = new Date();
													const weekFromNow = new Date(today);
													weekFromNow.setDate(today.getDate() + 7);
													const eventDate = new Date(event.date);
													return eventDate >= today && eventDate <= weekFromNow;
												})
												.map((event) => {
													const eventDate = new Date(event.date);
													const dayName = eventDate.toLocaleDateString(
														"en-US",
														{
															weekday: "short",
														},
													);
													const dayNum = eventDate.getDate();
													return (
														<div
															key={event.id}
															className="upcoming-item"
														>
															{dayName} {dayNum} • {event.name} • {event.time}
														</div>
													);
												})
										)}
									</div>
								</div>
							</div>
						)}

						{viewMode === "year" && renderYearView()}

						{/* RIGHT PANEL - Events list (month view only) */}
						{viewMode === "month" && (
							<div className="event-list-panel">
								<h3> My Events</h3>

								{/* Filter events based on selected date*/}

								{sortedEvents.length === 0 ? (
									<p>No events yet. Add your first event!</p>
								) : (
									sortedEvents.map((event) => (
										<Card
											key={event.id}
											className="event-card"
										>
											<Card.Body>
												<Card.Title>{event.name}</Card.Title>
												<Card.Text>
													<strong>Date:</strong> {event.date}
												</Card.Text>
												<Card.Text>
													<strong>Time:</strong> {event.time}
												</Card.Text>
												<Card.Text>
													<strong>Description:</strong> {event.description}
												</Card.Text>
												<Card.Text>
													<strong>Location:</strong> {event.location}
												</Card.Text>
												<div className="event-card-buttons">
													<Link
														to={`/add-event/${event.id}`}
														className="btn-edit"
													>
														Edit
													</Link>
													<button
														onClick={() => handleDelete(event.id)}
														className="btn-delete"
													>
														Delete
													</button>
												</div>
											</Card.Body>
										</Card>
									))
								)}
							</div>
						)}
					</div>
				</div>
			</main>
		</div>
	);
}

export default Dashboard;
