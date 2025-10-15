import React from "react";
import useTodoStore from "../store/useTodoStore";
import { toast } from "sonner";

const TodoItem = ({ todo }) => {
  const { toggleTodo, editTodo, deleteTodo} = useTodoStore();

  const handleEdit = () => {
    let newValue = prompt("Edit todo", todo.title);
    if (!newValue) return;
    editTodo(todo.id, newValue);
  };

  const handleDelete = () => {
    if (!confirm("Are you sure you want to delete this todo?")) return;
    deleteTodo(todo.id);
    toast.success("Todo deleted successfully");
  };

  const handleToggle = () => {
    toggleTodo(todo.id);
  };

  return (
    <div className="flex items-center justify-between p-3 bg-white rounded-2xl border border-gray-200">
      {/* Checkbox + Label */}
      <label className="flex items-center space-x-2 cursor-pointer">
        <input
          onChange={handleToggle}
          checked={todo.completed}
          type="checkbox"
          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
        />
        <span className="text-gray-800">{todo.title}</span>
      </label>

      {/* Actions */}
      <div className="flex space-x-2">
        <button onClick={handleEdit} className="p-2 rounded-xl hover:bg-gray-100 transition">
          ✎
        </button>
        <button onClick={handleDelete} className="p-2 rounded-xl hover:bg-gray-100 transition">
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
