import React, { useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import {
  getLocalStorage,
  setLocalStorage,
} from "./components/utils/localStorage";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import Navbar from "./components/navbar/Navbar";

const App = () => {
  const [userData, setUserData] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    setLocalStorage();
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleLogin = (username, password) => {
    const { admin, employees } = getLocalStorage();
    const userEmployee = employees.find(
      (user) => user.name === username && user.password === password
    );
    const userAdmin =
      admin.name === username && admin.password === password ? admin : null;

    if (userAdmin) {
      setUserData(userAdmin);
      setIsAdmin(true);
      console.log("Admin");
    } else if (userEmployee) {
      setUserData(userEmployee);
      setIsAdmin(false);
      console.log("Employee");
    } else {
      alert("Invalid credentials");
    }
  };

  const handleLogout = () => {
    setUserData(null);
    setIsAdmin(false);
  };

  const addTask = (task) => {
    setTasks((prev) => [
      ...prev,
      { ...task, id: Date.now(), status: "pending" },
    ]);
  };

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  return (
    <div className="bg-black text-white min-h-screen">
      {!userData ? (
        <Login handleLogin={handleLogin} />
      ) : (
        <>
          <Navbar name={userData.name} onLogout={handleLogout} />{" "}
          {/* ✅ Navbar here */}
          {isAdmin ? (
            <AdminDashboard
              employees={getLocalStorage().employees}
              tasks={tasks}
              addTask={addTask}
              updateTaskStatus={updateTaskStatus}
              user={userData}
            />
          ) : (
            <EmployeeDashboard
              user={userData}
              tasks={tasks.filter((task) => task.assignedTo === userData.id)}
              updateTaskStatus={updateTaskStatus}
            />
          )}
        </>
      )}
    </div>
  );
};

export default App;
