import React, { useEffect, useState } from "react";
// use react-router-dom
import { Link, useNavigate } from "react-router";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editData, setEditDate] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  const persist = (next) => {
    localStorage.setItem("tasks", JSON.stringify(next));
    setTasks(next);
  };

  const deleteTask = (id) => {
    if (!confirm("Are you sure you want to delete this task?")) return;
    const next = tasks.filter((task) => task.id !== id);
    persist(next);
    if (editingId === id) setEditingId(null);
  };
  const startEdit = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title || "");
    setEditDate(task.date || "");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
    setEditDate("");
  };

  const saveEdit = (id) => {
    const missing = [];
    if (!editTitle) missing.push("Title");
    if (!editData) missing.push("Date");
    if (missing.length) {
      alert("Please provide the following: " + missing.join(", "));
      return;
    }
    const next = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          title: editTitle,
          date: editData,
        };
      }
      return task;
    });
    persist(next);
    cancelEdit();
  };
  return (
    // constrained centered container so cards are not full-width
    <div>
      <nav>
        <div className="w-full bg-blue-700 text-white">
          <div className="flex items-center justify-between p-4">
            <div className="font-bold text-lg px-4">Task App</div>
            <div>
              <Link
                className="font-bold text-l px-[400px] hover:underline"
                to="/all-tasks"
              >
                All Task
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="max-w-xl mx-auto px-4">
          <div className="font-bold text-[28px] text-center mb-6 mt-6">
            Task List
          </div>

          <div className="bg-amber-400 p-4 rounded-b shadow">
            {tasks.length === 0 ? (
              <p className="text-gray-700 text-center py-8">No Tasks yet</p>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-white rounded-lg px-4 py-3 mb-3 flex items-start shadow-sm"
                >
                  <div className="flex-1">
                    {editingId === task.id ? (
                      <div className="space-y-2">
                        <input
                          className="w-full px-3 py-2 border rounded text-sm"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          placeholder="Title"
                        />
                        <input
                          className="w-full px-3 py-2 border rounded text-sm"
                          value={editData}
                          onChange={(e) => setEditDate(e.target.value)}
                          type="date"
                          placeholder="Date"
                        />
                        <div className="flex gap-3 justify-end">
                          <button
                            onClick={() => saveEdit(task.id)}
                            className="text-green-600 text-sm"
                          >
                            Save
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="text-gray-600 text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <Link
                          to={`/all-tasks/${task.id}`}
                          state={{ task }}
                          className="font-semibold text-sm text-blue-700 hover:underline"
                        >
                          {task.title}
                        </Link>
                        <div className="text-xs text-gray-500 mt-1">
                          {task.date}
                        </div>
                        {task.details ? (
                          <div className="text-xs text-gray-600 mt-1 line-clamp-2">
                            {task.details}
                          </div>
                        ) : null}
                      </>
                    )}
                  </div>

                  {editingId !== task.id && (
                    <div className="flex flex-col items-end ml-4 gap-2">
                      <button
                        onClick={() => startEdit(task)}
                        className="text-blue-600 text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-red-600 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tasks;
