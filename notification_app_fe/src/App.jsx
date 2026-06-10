import { Link, NavLink, Route, Routes } from 'react-router-dom';
import AllNotifications from './pages/AllNotifications';
import PriorityNotifications from './pages/PriorityNotifications';
import Register from './pages/Register';

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" to="/">
          <span className="brand-mark">CN</span>
          <span>
            <strong>Campus Notify</strong>
            <small>Roll No. 2315000632</small>
          </span>
        </Link>

        <nav className="side-nav" aria-label="Main navigation">
          <NavLink to="/" end>
            <span>All</span>
            <small>Notifications</small>
          </NavLink>
          <NavLink to="/priority">
            <span>Top 10</span>
            <small>Priority</small>
          </NavLink>
          <NavLink to="/register">
            <span>API</span>
            <small>Register</small>
          </NavLink>
        </nav>

        <div className="sidebar-note">
          <span className="status-dot" />
          Logging middleware active
        </div>
      </aside>

      <main className="content">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<AllNotifications />} />
          <Route path="/priority" element={<PriorityNotifications />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
