import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="p-20 text-center space-y-4 bg-gray-50 min-h-[calc(100vh-68px)] flex flex-col justify-center items-center">
      <h1 className="text-4xl font-extrabold text-slate-800">Welcome to To Do List App</h1>
      <p className="text-gray-500 max-w-md">This is testing for Basic React Learning....</p>
      <Link to="/todos" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold shadow-md hover:bg-blue-700 transition-all">
        Get Started
      </Link>
    </div>
  );
}