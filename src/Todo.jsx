import { useEffect, useState } from "react";
import { FaPlus, FaTrash, FaXmark, FaPen } from "react-icons/fa6";

export default function Todo() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  // form states
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [date, setDate] = useState("");
  const [priority, setPriority] = useState("low");

  // 🔍 SEARCH & FILTER
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ADD / UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setTasks(
        tasks.map((t) =>
          t.id === editId ? { ...t, title, desc, date, priority } : t
        )
      );
    } else {
      setTasks([...tasks, { id: Date.now(), title, desc, date, priority }]);
    }

    resetForm();
  };

  const resetForm = () => {
    setTitle("");
    setDesc("");
    setDate("");
    setPriority("low");
    setEditId(null);
    setShowForm(false);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const editTask = (task) => {
    setEditId(task.id);
    setTitle(task.title);
    setDesc(task.desc);
    setDate(task.date);
    setPriority(task.priority);
    setShowForm(true);
  };

  // 🎯 JS JAISE FILTER LOGIC
  const filteredTasks = tasks.filter((task) => {
    const searchMatch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.desc.toLowerCase().includes(search.toLowerCase());

    const priorityMatch =
      filterPriority === "all" || task.priority === filterPriority;

    return searchMatch && priorityMatch;
  });

  // 🎨 COLORS (JS jaisa)
  const borderColor = {
    high: "border-red-500",
    medium: "border-yellow-500",
    low: "border-green-500",
  };

  const bgColor = {
    high: "bg-red-200 text-red-700",
    medium: "bg-yellow-200 text-yellow-700",
    low: "bg-green-200 text-green-700",
  };

  return (
    <>
      {/* HEADER */}
      <header className="flex justify-between items-center bg-blue-50 px-8 py-3">
        <h1 className="text-4xl font-extrabold text-blue-600">Todo-List</h1>

        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <FaPlus /> Add Todo
        </button>
      </header>

      {/* SEARCH + FILTER */}
      <div className="flex justify-center gap-3 mt-10">
        <input
          placeholder="Search here..."
          className="w-[420px] border-2 rounded px-3 py-2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border-2 rounded px-3 py-2 w-[140px]"
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
        >
          <option value="all">All</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      {/* LIST */}
      <div className="flex flex-col items-center gap-4 mt-8">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className={`w-[750px] bg-white shadow rounded p-6 flex justify-between border-l-4 ${borderColor[task.priority]}`}
          >
            <div>
              <h2 className="text-xl font-bold">{task.title}</h2>
              <p>{task.desc}</p>

              <div className="flex gap-3 mt-2 text-sm">
                <span
                  className={`px-3 py-1 rounded-full capitalize ${bgColor[task.priority]}`}
                >
                  {task.priority} priority
                </span>
                <span>Due: {task.date}</span>
              </div>
            </div>

            <div className="flex gap-4 text-lg">
              <FaPen
                className="cursor-pointer"
                onClick={() => editTask(task)}
              />
              <FaTrash
                className="cursor-pointer"
                onClick={() => deleteTask(task.id)}
              />
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <form
            onSubmit={handleSubmit}
            className="bg-white w-[400px] p-6 rounded relative flex flex-col gap-3"
          >
            <FaXmark
              className="absolute right-4 top-4 cursor-pointer"
              onClick={resetForm}
            />

            <h2 className="text-xl font-bold">
              {editId ? "Update Task" : "Add New Task"}
            </h2>

            <input
              type="text"
              placeholder="Task Title"
              className="border-2 rounded px-3 py-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <textarea
              placeholder="Description"
              className="border-2 rounded px-3 py-2"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              required
            />

            <input
              type="date"
              className="border-2 rounded px-3 py-2"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <select
              className="border-2 rounded px-3 py-2"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>

            <button className="bg-blue-600 text-white py-2 rounded">
              {editId ? "Update Task" : "Add Task"}
            </button>
          </form>
        </div>
      )}
    </>
  );
}
