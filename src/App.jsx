import "./App.css";
import Header from "./components/Header";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddEvent from "./pages/AddEvent";

function App() {
	return (
		<div className="App">
			<Header />
			<Register />
			<Login />
			<Dashboard />
			<AddEvent />  
			<h1>Personal Event Planner</h1>
			<p>Getting started...</p>
		</div>
	);
}

export default App;
