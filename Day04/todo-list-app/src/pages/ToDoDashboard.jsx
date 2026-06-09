import { useState } from "react";
import TodoInput from "../components/ToDoInput";
import { useTodo } from "../hooks/useTodo";

 
export default function TodoDashboard() {
    const {todos,toggleTodo,deleteTodo,editTodo} = useTodo();

    const [editingId,setEditingId] =useState(null);
    const [editText,setEditText] =useState("");

    const handleSaveEdit=(id)=>{ 
        if (editText.trim() === "") return;
        editTodo(id,editText);
        setEditingId(null);
        setEditText("");
    }
  return (
    <div className="max-w-2xl mx-auto p-6 mt-10 bg-white rounded-2xl shadow-xl border border-gray-100">
      <h1 className="text-3xl font-extrabold text-slate-800 mb-6 text-center">🎯 My Todo Dashboard</h1>
 
      <TodoInput />
 
      <div className="mt-8 space-y-3">
        {todos.length === 0 ? (
          <p className="text-center text-gray-400 py-6">There is no tasks to show!</p>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                todo.isCompleted ? 'bg-gray-50 border-gray-200 opacity-70' : 'bg-white border-blue-100 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 flex-1 mr-4"> 
                <input
                  type="checkbox"
                  checked={todo.isCompleted}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 cursor-pointer accent-blue-600 rounded"
                />
 
                {editingId === todo.id ? (
                  <input
                    type="text"
                    value={editText || ""}
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-1 border-b-2 border-blue-500 outline-none p-1 text-base"
                    autoFocus
                  />
                ) : (
                  <span
                    className={`text-base font-medium break-all ${
                      todo.isCompleted ? 'line-through text-gray-400' : 'text-slate-700'
                    }`}
                  >
                    {todo.title}
                  </span>
                )}
              </div>
 
              <div className="flex gap-2">
                {editingId === todo.id ? (
                  <button
                    onClick={() => handleSaveEdit(todo.id)}
                    className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditingId(todo.id);
                      setEditText(todo.title);  
                    }}
                    disabled={todo.isCompleted}
                    className="bg-gray-500 hover:bg-gray-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow disabled:opacity-50"
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="bg-red-500 hover:bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}