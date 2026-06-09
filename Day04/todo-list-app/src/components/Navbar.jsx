import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar(){

    const {user,logout}= useAuth();
console.log("active user",user)
    return (
        <nav className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      <div className="text-xl font-bold tracking-wider">
        <Link to="/" className="hover:text-blue-400 transition-colors">To Do List</Link>
      </div>

      <div className="flex items-center space-x-6 font-medium">
        <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
        
        {user ? (
          <>
            <Link to="/todos" className="hover:text-blue-400 transition-colors">My Todos</Link>
            <span className="text-sm bg-slate-800 px-3 py-1.5 rounded-md text-gray-300 border border-slate-700">
              👤 {user.email}
            </span>
            <button 
              onClick={logout}
              className="bg-red-600 cursor-pointer hover:bg-red-700 text-white px-4 py-1.5 rounded-md text-sm font-bold shadow-md transition-all"
            >
              Logout
            </button>
          </>
        ) : (
            <>
            <Link 
            to="/register" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-md text-sm font-bold shadow-md transition-all"
          >
            Register
          </Link>
          <Link 
            to="/login" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-md text-sm font-bold shadow-md transition-all"
          >
            Login
          </Link>
          </>
        )}
      </div>
    </nav>
    )
}