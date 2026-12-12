
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

function toDateTimeLocal(dateValue) {
  if (!dateValue) return "";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "";

  const offset = date.getTimezoneOffset() * 60000;

  return new Date(date.getTime() - offset)
    .toISOString()
    .slice(0, 16);
}

function EditEvent() {
  const { id } = useParams();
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

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);

        const response = await api.get(`/events/${id}`);
        const event = response.data.data;

        setFormData({
          title: event.title || "",
          description: event.description || "",
          location: event.location || "",
          startDate: toDateTimeLocal(event.startDate),
          endDate: toDateTimeLocal(event.endDate),
          capacity: event.capacity ?? "",
          ticketPrice: event.ticketPrice ?? "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load event details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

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
      setSaving(true);

      const payload = {
        ...formData,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
        capacity: Number(formData.capacity),
        ticketPrice: Number(formData.ticketPrice),
      };

      await api.put(`/events/${id}`, payload);

      navigate("/admin/events", {
        state: { message: "Event updated successfully." },
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update event."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="event-form-page">Loading event details...</div>;
  }

  return (
    <div className="event-form-page">
      <div className="event-form-container">
        <div className="event-form-header">
          <span className="manage-events-label">EVENT MANAGEMENT</span>
          <h1>Edit Event</h1>
          <p>Update your event information.</p>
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
              disabled={saving}
            >
              {saving ? "Updating..." : "Update Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditEvent;
