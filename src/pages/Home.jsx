function Home() {
  return (
    <div>

      <h1>Dashboard Overview</h1>

      <div className="dashboard-grid">

        <div className="card">
          <h3>Total Users</h3>
          <p>1,245</p>
        </div>

        <div className="card">
          <h3>Active Projects</h3>
          <p>18</p>
        </div>

        <div className="card">
          <h3>Revenue</h3>
          <p>$12,450</p>
        </div>

        <div className="card">
          <h3>Pending Tasks</h3>
          <p>7</p>
        </div>

      </div>

    </div>
  );
}

export default Home;