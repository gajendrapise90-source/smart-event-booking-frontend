
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/events");
      const result = response.data;

      const eventList = Array.isArray(result)
        ? result
        : result.data || [];

      setEvents(eventList);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load events."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleStatusChange = async (event) => {
    const eventId = event._id || event.id;
    const isPublished = event.status === "published";

    try {
      setUpdatingId(eventId);
      setError("");
      setMessage("");

      if (isPublished) {
        await api.patch(`/events/${eventId}/unpublish`);
        setMessage("Event unpublished successfully.");
      } else {
        await api.patch(`/events/${eventId}/publish`);
        setMessage("Event published successfully.");
      }

      await fetchEvents();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update event status."
      );
    } finally {
      setUpdatingId("");
    }
  };

  if (loading) {
    return <div className="manage-events-page">Loading events...</div>;
  }

  return (
    <div className="manage-events-page">
      <div className="manage-events-header">
        <div>
          <span className="manage-events-label">ADMIN DASHBOARD</span>
          <h1>Manage Events</h1>
          <p>Create, update and manage your events.</p>
        </div>

        <Link to="/admin/events/create" className="create-event-button">
          + Create Event
        </Link>
      </div>

      {message && <div className="event-success-message">{message}</div>}
      {error && <div className="event-error-message">{error}</div>}

      {events.length === 0 ? (
        <div className="manage-events-empty">
          <h2>No events found</h2>
          <p>Create your first event to get started.</p>
        </div>
      ) : (
        <div className="manage-events-table-wrapper">
          <table className="manage-events-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Location</th>
                <th>Date</th>
                <th>Capacity</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {events.map((event) => {
                const eventId = event._id || event.id;

                return (
                  <tr key={eventId}>
                    <td>
                      <strong>{event.title}</strong>
                    </td>

                    <td>{event.location}</td>

                    <td>
                      {event.startDate
                        ? new Date(event.startDate).toLocaleDateString("en-IN")
                        : "N/A"}
                    </td>

                    <td>{event.capacity}</td>

                    <td>₹{event.ticketPrice}</td>

                    <td>
                      <span
                        className={`manage-event-status ${
                          event.status === "published"
                            ? "published"
                            : "draft"
                        }`}
                      >
                        {event.status || "draft"}
                      </span>
                    </td>

                    <td>
                      <div className="manage-event-actions">
                        <Link
                          to={`/admin/events/edit/${eventId}`}
                          className="edit-event-button"
                        >
                          Edit
                        </Link>

                        <button
                          type="button"
                          className="toggle-event-button"
                          disabled={updatingId === eventId}
                          onClick={() => handleStatusChange(event)}
                        >
                          {updatingId === eventId
                            ? "Updating..."
                            : event.status === "published"
                              ? "Unpublish"
                              : "Publish"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ManageEvents;
