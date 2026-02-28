function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.clear();   // removes token & user
    window.location.href = "/login";  // redirect to login
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome {user?.name}</p>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;