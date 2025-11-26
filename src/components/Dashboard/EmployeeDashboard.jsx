import React from "react";

const EmployeeDashboard = ({ user, tasks, updateTaskStatus }) => {
  return (
    <div className="p-10">
      <h1 className="text-3xl mb-6">Welcome, {user.name} (Employee)</h1>

      <h2 className="text-2xl mb-4">Your Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks assigned yet.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-700">
          <thead>
            <tr className="bg-gray-700">
              <th className="border border-gray-600 p-2">Title</th>
              <th className="border border-gray-600 p-2">Deadline</th>
              <th className="border border-gray-600 p-2">Status</th>
              <th className="border border-gray-600 p-2">Update Status</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="even:bg-gray-900">
                <td className="border border-gray-600 p-2">{task.title}</td>
                <td className="border border-gray-600 p-2">{task.deadline}</td>
                <td className="border border-gray-600 p-2">{task.status}</td>
                <td className="border border-gray-600 p-2">
                  {task.status === "pending" ? (
                    <>
                      <button
                        onClick={() => updateTaskStatus(task.id, "completed")}
                        className="bg-green-600 px-2 py-1 rounded hover:bg-green-500 mr-2"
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
                  ) : (
                    <span>
                      {task.status.charAt(0).toUpperCase() +
                        task.status.slice(1)}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default EmployeeDashboard;
