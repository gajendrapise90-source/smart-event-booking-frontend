
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ManageUsers from "./pages/admin/ManageUsers";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import MyBookings from "./pages/MyBookings";
import NotFound from "./pages/NotFound";

import ManageEvents from "./pages/admin/ManageEvents";
import CreateEvent from "./pages/admin/CreateEvent";
import EditEvent from "./pages/admin/EditEvent";

import "./App.css";


function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/events" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/events" replace />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Public Events */}
        <Route path="/events" element={<Events />} />
        <Route path="/events/:id" element={<EventDetails />} />

        {/* User Bookings */}
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />

        {/* Event Management */}

        <Route
          path="/admin/events"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <ManageEvents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/events/create"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <CreateEvent />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/events/edit/:id"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <EditEvent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <ManageUsers />
            </ProtectedRoute>
          }
        />
        {/* Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
