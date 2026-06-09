
import './App.css'
import { useTheme } from './hooks/UseTheme';
import ApiTest from './pages/ApiTest';
import Register from './pages/Register';
import Todos from './pages/Todos';
import UseEffectTest from './pages/UseEffectTest';

function App() {
  const { isDarkMode, toggleTheme } = useTheme();
  return (
    <div className={`p-20 text-center min-h-screen transition-all duration-300 ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-gray-100 text-black'}`}>

      <button
        onClick={toggleTheme}
        className="  text-white rounded-lg font-bold shadow-md hover:bg-blue-700 cursor-pointer"
      >
        {isDarkMode ? "☀️" : "🌙"}
      </button>

      <h1 className={`text-2xl ${isDarkMode ? 'text-white' : 'text-yellow-500'} `}>Hello I am Creating Simple Todo List</h1>
      
      <Register />
      <Todos />
      <UseEffectTest />
      <ApiTest />

    </div>
  )
}

export default App
