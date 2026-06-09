 
import './App.css' 
import ThemeProvider from './context/ThemeContext';
// import { useTheme } from './hooks/UseTheme';
import UseEffectTest from './pages/UseEffectTest';

function App() { 
// const {isDarkMode,toggleTheme} = useTheme;
  return (
    <ThemeProvider>
             
      <h1 className='text-2xl text-yellow-600'>Hello I am Creating Simple Todo List</h1>
      <UseEffectTest />
    </ThemeProvider>
  )
}

export default App
