import React from "react";
import { useTodos } from "../context/TodoContext";

const TodoFilters = () => {
  const { filter , setFilter } = useTodos()
  return (
    <div className="flex gap-2 justify-center">
      <button onClick={() => setFilter("all")} className={`cursor-pointer px-3 py-1 rounded ${filter === "all" ? "bg-blue-500 text-white" : "bg-gray-200"}`}>All</button>
      <button onClick={() => setFilter("active")} className={`cursor-pointer px-3 py-1 rounded ${filter === "active" ? "bg-blue-500 text-white" : "bg-gray-200"}`}>
        Active
      </button>
      <button onClick={() => setFilter('completed')} className={`cursor-pointer px-3 py-1 rounded ${filter === "completed" ? "bg-blue-500 text-white" : "bg-gray-200"}`}>
        Completed
      </button>
    </div>
  );
};

export default TodoFilters;
