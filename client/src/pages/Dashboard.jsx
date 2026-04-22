import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/tasks", {
      headers: { Authorization: token },
    });
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title) return;
    await axios.post(
      "http://localhost:5000/api/tasks",
      { title },
      { headers: { Authorization: token } }
    );
    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
      headers: { Authorization: token },
    });
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">
      
      <div className="bg-white w-[400px] p-6 rounded-2xl shadow-xl">
        
        <h1 className="text-2xl font-bold text-center mb-4">
          📋 Task Dashboard
        </h1>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            className="flex-1 p-2 border rounded-lg outline-none"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter new task..."
          />
          <button
            onClick={addTask}
            className="bg-indigo-600 text-white px-4 rounded-lg hover:bg-indigo-700"
          >
            Add
          </button>
        </div>

        {/* Tasks */}
        <div className="space-y-3 max-h-[300px] overflow-y-auto">
          {tasks.map((t) => (
            <div
              key={t._id}
              className="flex justify-between items-center bg-gray-100 p-3 rounded-lg shadow-sm"
            >
              <span className="text-gray-800">{t.title}</span>
              <button
                onClick={() => deleteTask(t._id)}
                className="text-red-500 font-semibold hover:text-red-700"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}