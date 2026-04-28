import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddEvent from "./pages/AddEvent";
import Help from "./pages/Help";
import { EventProvider } from "./context/EventContext";
import { AuthProvider } from "./context/AuthContext";

function App() {
	return (
		<BrowserRouter>
			<AuthProvider> {/* Makes user login data available to entire app */}
				<EventProvider> {/* Makes event data available to entire app */}
					<div className="App">
						<Header />
						<div className="content">
							<Routes>
								<Route path="/" element={<Home />} />
								<Route
									path="/dashboard"
									element={<Dashboard />}
								/>
								<Route
									path="/register"
									element={<Register />}
								/>
								<Route
									path="/login"
									element={<Login />}
								/>
								<Route
									path="/add-event/:id?"
									element={<AddEvent />}
								/>
								<Route
									path="/help"
									element={<Help />}
								/>
							</Routes>
						</div>
					</div>
				</EventProvider>
			</AuthProvider>
		</BrowserRouter>
	);
}

export default App;
