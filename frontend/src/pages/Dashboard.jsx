const Dashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-medium">Total Customers</h2>
          <p className="text-2xl font-bold mt-2">120</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-medium">Transactions</h2>
          <p className="text-2xl font-bold mt-2">85</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-medium">Reports</h2>
          <p className="text-2xl font-bold mt-2">12</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;