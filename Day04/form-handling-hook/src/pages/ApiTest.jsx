import  { useState, useEffect } from 'react';

export default function ApiTest() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Standard Javascript Fetch API
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        setTodos(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h2>🌐 Real API Fetching Test</h2>

      {loading && <p style={{ color: 'blue' }}>Loading data from server...</p>}
      
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {!loading && !error && (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {todos.map((todo) => (
            <li 
              key={todo.id} 
              style={{
                padding: '10px',
                margin: '5px 0',
                background: todo.completed ? '#f0f0f0' : '#e3f2fd',
                borderRadius: '5px',
                textDecoration: todo.completed ? 'line-through' : 'none'
              }}
            >
              🔑 ID: {todo.id} - {todo.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}