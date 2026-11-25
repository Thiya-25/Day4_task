
import "./App.css";

import dashboardData from "./data/dashboardData";

import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import RecentTasks from "./components/RecentTasks";
import ActiveProjects from "./components/ActiveProjects";

function App() {
  const data = dashboardData;

  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <Sidebar menuItems={data.menu} />

      {/* Main Content */}
      <main className="main-content">

        {/* Topbar */}
        <header className="topbar">
          <div className="search-box">
            <span>⌕</span>
            <input placeholder="Search projects, tasks, or team..." />
          </div>

          <div className="topbar-right">
            <button className="notification">♡</button>

            <div className="profile">
              <div className="avatar">
                {data.user.name.charAt(0)}
              </div>
              <span>{data.user.name}</span>
            </div>
          </div>
        </header>

        {/* Welcome Section */}
        <section className="welcome">
          <div>
            <h1>Welcome back, {data.user.name} 👋</h1>
            <p>Here's what's happening at PulseWorks AI today</p>
          </div>

          <span className="date">{data.user.date}</span>
        </section>

        {/* Statistics */}
        <section className="stats-grid">
          {data.stats.map((stat) => (
            <StatCard key={stat.title} stat={stat} />
          ))}
        </section>

        {/* Dashboard Sections */}
        <section className="dashboard-grid">

          <RecentTasks tasks={data.tasks} />

          <ActiveProjects projects={data.projects} />

        </section>

      </main>
    </div>
  );
}

export default App;
