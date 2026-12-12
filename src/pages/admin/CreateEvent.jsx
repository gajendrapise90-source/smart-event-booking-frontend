
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

function CreateEvent() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    startDate: "",
    endDate: "",
    capacity: "",
    ticketPrice: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      setError("End date must be after start date.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...formData,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
        capacity: Number(formData.capacity),
        ticketPrice: Number(formData.ticketPrice),
      };

      await api.post("/events", payload);

      navigate("/admin/events", {
        state: { message: "Event created successfully." },
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create event."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="event-form-page">
      <div className="event-form-container">
        <div className="event-form-header">
          <span className="manage-events-label">EVENT MANAGEMENT</span>
          <h1>Create New Event</h1>
          <p>Enter the details below to create an event.</p>
        </div>

        {error && <div className="event-error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="event-form">
          <div className="event-form-group">
            <label htmlFor="title">Event Title *</label>
            <input
              id="title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              maxLength={150}
              required
              placeholder="Enter event title"
            />
          </div>

          <div className="event-form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              maxLength={5000}
              rows={5}
              placeholder="Describe your event"
            />
          </div>

          <div className="event-form-group">
            <label htmlFor="location">Location *</label>
            <input
              id="location"
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              maxLength={300}
              required
              placeholder="Enter event location"
            />
          </div>

          <div className="event-form-row">
            <div className="event-form-group">
              <label htmlFor="startDate">Start Date & Time *</label>
              <input
                id="startDate"
                type="datetime-local"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="event-form-group">
              <label htmlFor="endDate">End Date & Time *</label>
              <input
                id="endDate"
                type="datetime-local"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                min={formData.startDate || undefined}
                required
              />
            </div>
          </div>

          <div className="event-form-row">
            <div className="event-form-group">
              <label htmlFor="capacity">Total Capacity *</label>
              <input
                id="capacity"
                type="number"
                name="capacity"
                value={formData.capacity}
                onChange={handleChange}
                min="1"
                step="1"
                required
                placeholder="Enter total seats"
              />
            </div>

            <div className="event-form-group">
              <label htmlFor="ticketPrice">Ticket Price (₹) *</label>
              <input
                id="ticketPrice"
                type="number"
                name="ticketPrice"
                value={formData.ticketPrice}
                onChange={handleChange}
                min="0"
                step="any"
                required
                placeholder="Enter ticket price"
              />
            </div>
          </div>

          <div className="event-form-actions">
            <Link to="/admin/events" className="event-cancel-button">
              Cancel
            </Link>

            <button
              type="submit"
              className="event-submit-button"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateEvent;
