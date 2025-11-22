import { useLocation, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const location = useLocation();
  const user = location.state;
  const navigate = useNavigate()

  const logout = () =>{
      navigate("/")
  }

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">Dashboard</h1>

      <div className="bg-white shadow p-4 rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Your Details</h2>

        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Age:</strong> {user.age}</p>
        <p><strong>Gender:</strong> {user.gender}</p>

        <div className="mt-4 text-xl font-bold text-green-600 flex items-center justify-between">
          Score: {user.score}
          <button className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer" onClick={logout}>LogOut</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
