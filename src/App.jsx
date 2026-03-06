import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddEvent from "./pages/AddEvent";
import Help from "./pages/Help";

function App() {
	return (
		<BrowserRouter>
			<div className="App">
				<Header />
				<div className="content">
					<Routes>
						<Route
							path="/"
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
							path="/add-event"
							element={<AddEvent />}
						/>
						<Route
							path="/help"
							element={<Help />}
						/>
					</Routes>
				</div>
			</div>
		</BrowserRouter>
	);
}

export default App;
