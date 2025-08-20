import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import MyBooks from "./pages/MyBooks";
import Requests from "./pages/Requests";
import "./App.css";

function App() {
  return (
    <div>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/mybooks" element={<MyBooks />} />
          <Route path="/requests" element={<Requests />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;