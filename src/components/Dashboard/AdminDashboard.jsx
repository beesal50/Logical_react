import React, { useState } from "react";

const AdminDashboard = ({
  employees,
  tasks,
  addTask,
  updateTaskStatus,
  user,
}) => {
  const [title, setTitle] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !assignedTo || !deadline) {
      alert("Please fill all fields");
      return;
    }

    addTask({
      title,
      assignedTo: Number(assignedTo), // convert string to number
      deadline,
    });

    setTitle("");
    setAssignedTo("");
    setDeadline("");
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl mb-6">Welcome, {user.name} (Admin)</h1>

      <form
        onSubmit={handleSubmit}
        className="mb-10 space-y-4 border p-6 rounded bg-gray-800"
      >
        <h2 className="text-xl mb-4">Assign New Task</h2>

        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="p-2 rounded w-full"
        />

        <select
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
          className="p-2 rounded w-full"
        >
          <option value="" className="text-black">
            Select Employee
          </option>
          {employees.map((emp) => (
            <option className="text-black" key={emp.id} value={emp.id}>
              {emp.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className="p-2 rounded w-full"
        />

        <button
          type="submit"
          className="bg-amber-500 px-4 py-2 rounded hover:bg-amber-400"
        >
          Assign Task
        </button>
      </form>

      <h2 className="text-2xl mb-4">All Tasks</h2>

      <table className="w-full border-collapse border border-gray-700">
        <thead>
          <tr className="bg-gray-700">
            <th className="border border-gray-600 p-2">Title</th>
            <th className="border border-gray-600 p-2">Assigned To</th>
            <th className="border border-gray-600 p-2">Deadline</th>
            <th className="border border-gray-600 p-2">Status</th>
            <th className="border border-gray-600 p-2">Update Status</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center p-4">
                No tasks assigned yet.
              </td>
            </tr>
          )}
          {tasks.map((task) => {
            const assignedEmp = employees.find(
              (emp) => emp.id === task.assignedTo
            );
            return (
              <tr key={task.id} className="even:bg-gray-900">
                <td className="border border-gray-600 p-2">{task.title}</td>
                <td className="border border-gray-600 p-2">
                  {assignedEmp ? assignedEmp.name : "Unknown"}
                </td>
                <td className="border border-gray-600 p-2">{task.deadline}</td>
                <td className="border border-gray-600 p-2">{task.status}</td>
                <td className="border border-gray-600 p-2 space-x-2">
                  {task.status === "pending" && (
                    <>
                      <button
                        onClick={() => updateTaskStatus(task.id, "completed")}
                        className="bg-green-600 px-2 py-1 rounded hover:bg-green-500"
                      >
                        Complete
                      </button>
                      <button
                        onClick={() => updateTaskStatus(task.id, "failed")}
                        className="bg-red-600 px-2 py-1 rounded hover:bg-red-500"
                      >
                        Fail
                      </button>
                    </>
                  )}
                  {(task.status === "completed" ||
                    task.status === "failed") && (
                    <span>
                      {task.status.charAt(0).toUpperCase() +
                        task.status.slice(1)}
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
