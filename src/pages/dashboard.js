import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      navigate("/");
    } else {
      setUser(storedUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user) return null;

  // ✅ Dummy Events Data
  const events = [
    {
      id: 1,
      title: "Hackathon 2026",
      regStart: "10 Feb 2026",
      regEnd: "15 Feb 2026",
      eventStart: "2026-02-20T10:00:00",
      eventEnd: "2026-02-20T16:00:00",
      time: "10AM - 4PM",
      venue: "Seminar Hall A",
      attendance: true,
    },
    {
      id: 2,
      title: "AI Workshop",
      regStart: "1 Feb 2026",
      regEnd: "5 Feb 2026",
      eventStart: "2026-02-25T09:00:00",
      eventEnd: "2026-02-25T12:00:00",
      time: "9AM - 12PM",
      venue: "Lab 3",
      attendance: false,
    },
    {
      id: 3,
      title: "Web Dev Bootcamp",
      regStart: "1 Jan 2026",
      regEnd: "5 Jan 2026",
      eventStart: "2026-01-10T10:00:00",
      eventEnd: "2026-01-10T16:00:00",
      time: "10AM - 4PM",
      venue: "Auditorium",
      attendance: true,
    },
  ];

  const now = new Date();

  const upcoming = events.filter(
    (e) => new Date(e.eventStart) > now
  );

  const ongoing = events.filter(
    (e) =>
      new Date(e.eventStart) <= now &&
      new Date(e.eventEnd) >= now
  );

  const completed = events.filter(
    (e) => new Date(e.eventEnd) < now
  );

  const renderEvent = (event) => (
    <div key={event.id} className="event-card">
      <h2>{event.title}</h2>
      <p>Reg Start: {event.regStart}</p>
      <p>Reg End: {event.regEnd}</p>
      <p>Time: {event.time}</p>
      <p>Venue: {event.venue}</p>
      <p>
        Attendance: {event.attendance ? "Present ✅" : "Absent ❌"}
      </p>

      <div className="event-buttons">
        <button>Show QR</button>
        <button>Give Feedback</button>
      </div>
    </div>
  );

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">CEH</h2>

        <ul>
          <li className="active">Dashboard</li>

          {user.role === "student" && (
            <>
              <li>Events</li>
              <li>Upcoming</li>
              <li>Ongoing</li>
              <li>Certifications</li>
            </>
          )}

          {user.role === "admin" && (
            <>
              <li>Manage Users</li>
              <li>All Events</li>
              <li>Reports</li>
            </>
          )}

          <li>Profile</li>
          <li onClick={handleLogout}>Logout</li>
        </ul>
      </div>

      {/* Main Section */}
      <div className="main-section">

        <div className="topbar">
          <h2>Campus Events Hub</h2>
          <div className="profile-circle">
            {user.name.charAt(0).toUpperCase()}
          </div>
        </div>

        <div className="content">

          <div className="welcome-card">
            <h1>Welcome Back, {user.name}!</h1>
            <p>You are logged in as {user.role}.</p>
          </div>

          {/* ✅ Events Section for Students */}
          {user.role === "student" && (
            <div className="events-section">

              <h2>Upcoming Events</h2>
              {upcoming.length > 0
                ? upcoming.map(renderEvent)
                : <p>No Upcoming Events</p>}

              <h2>Ongoing Events</h2>
              {ongoing.length > 0
                ? ongoing.map(renderEvent)
                : <p>No Ongoing Events</p>}

              <h2>Completed Events</h2>
              {completed.length > 0
                ? completed.map(renderEvent)
                : <p>No Completed Events</p>}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default Dashboard;