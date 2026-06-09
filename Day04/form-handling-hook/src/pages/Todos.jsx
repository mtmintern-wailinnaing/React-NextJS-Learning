import { useState, useEffect } from 'react';

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newTitle, setNewTitle] = useState('');
  const [issubmitting, setIsSubmitting] = useState(false);

 
  useEffect(() => {
    const fetchApiData = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
        if (!response.ok) throw new Error('Failed to fetch data, Check your internet connection...!');
        const data = await response.json();
        setTodos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchApiData();
  }, []);

 
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      setIsSubmitting(true);
      const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
        method: 'POST',
        body: JSON.stringify({
          title: newTitle,
          completed: false,
          userId: 1,
        }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      });

      if (!response.ok) throw new Error('Failed to create task!');
      
      const createdTodo = await response.json();
       
      setTodos((prev) => [createdTodo, ...prev]);
      setNewTitle('');
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">🚀 API POST Method Test</h2>

 
      <form onSubmit={handleAddTask} className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Type new API task..."
          className="flex-1 border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-blue-500 transition-all text-sm"
          disabled={issubmitting}
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors shadow disabled:bg-blue-400"
          disabled={issubmitting}
        >
          {issubmitting ? 'Adding...' : 'Add Task'}
        </button>
      </form>
 
      {loading && <p className="text-center text-blue-500 font-medium">Fetching resources...</p>}
      {error && <p className="text-center text-red-500 font-medium">Error: {error}</p>}

 
      {!loading && !error && (
        <div className="flex flex-col gap-2">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                todo.completed ? 'bg-gray-50 border-gray-200' : 'bg-white border-blue-100 shadow-sm'
              }`}
            >
 
              <span
                className={`text-sm ${
                  todo.completed ? 'line-through text-gray-400' : 'text-gray-700 font-medium'
                }`}
              >
                {todo.title}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}